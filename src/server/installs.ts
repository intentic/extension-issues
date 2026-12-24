import { readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import type { ExtensionServerApi } from "@intentic/extension-api";
import { z } from "zod";
import type { IssueInstall } from "../wire.ts";

// Whether the reporter's script is actually loading, per site, to tell an intake nobody pasted apart from one whose site
// is not on its list: per intake, per origin, whether it was let in, when it last loaded and roughly how often. Counts are
// written on a timer rather than per page load; a restart loses at most that many seconds of them.

const FILE = `installs.json`;
// Where it lived until 2026-12-24, the daemon's file before this backend's; read once, into the document, then removed.
const OLD_FILE = `.intentic/records/issue-installs.json`;

const ProbeSchema = z.object({ allowed: z.boolean(), lastSeenAt: z.number(), loads: z.number() });
const InstallsSchema = z.record(z.string(), z.record(z.string(), ProbeSchema));
type Installs = z.infer<typeof InstallsSchema>;

const FLUSH_MS = 30_000;
// Origins beyond this are evicted least recently seen first, so an actively installing site's entry is kept.
const MAX_ORIGINS_PER_INTAKE = 20;

export interface InstallsStore {
    // Records one script load; `allowed` is the decision actually made.
    readonly record: (intakeId: string, origin: string, allowed: boolean, now: number) => void;
    // Newest first.
    readonly list: (intakeId: string) => Promise<IssueInstall[]>;
    readonly flush: () => Promise<void>;
}

const newestFirst = (origins: Installs[string]): [string, z.infer<typeof ProbeSchema>][] => Object.entries(origins).toSorted(([, a], [, b]) => b.lastSeenAt - a.lastSeenAt);

// `into`, with the loads heard since it was written added.
const merged = (into: Installs, heard: Installs): Installs => {
    const next = { ...into };
    for (const [intakeId, origins] of Object.entries(heard)) {
        const all = { ...next[intakeId] };
        for (const [origin, probe] of Object.entries(origins)) {
            all[origin] = { ...probe, loads: probe.loads + (all[origin]?.loads ?? 0) };
        }
        next[intakeId] = Object.fromEntries(newestFirst(all).slice(0, MAX_ORIGINS_PER_INTAKE));
    }
    return next;
};

export const installsStore = (api: Pick<ExtensionServerApi, `document` | `workspaceRoot`>, log: (message: string) => void): InstallsStore => {
    const document = api.document<Installs>(FILE, { parse: (raw) => InstallsSchema.safeParse(raw).data, fallback: () => ({}) });
    let heard: Installs = {};
    let timer: NodeJS.Timeout | undefined;

    const adopt = async (): Promise<void> => {
        const old = join(api.workspaceRoot, OLD_FILE);
        const text = await readFile(old, `utf8`).catch(() => undefined);
        if (text === undefined) {
            return;
        }
        let kept: Installs = {};
        try {
            kept = InstallsSchema.parse(JSON.parse(text));
        } catch {
            // A diagnostic this build cannot read: started again rather than refused.
        }
        await document.update((all) => merged(kept, all));
        await rm(old, { force: true });
    };
    const ready = adopt().catch((error: unknown) => log(`the install probes kept before could not be carried over: ${String(error)}`));

    const flush = async (): Promise<void> => {
        clearTimeout(timer);
        timer = undefined;
        await ready;
        const batch = heard;
        heard = {};
        if (Object.keys(batch).length > 0) {
            await document.update((all) => merged(all, batch));
        }
    };

    return {
        record: (intakeId, origin, allowed, now) => {
            heard = merged(heard, { [intakeId]: { [origin]: { allowed, lastSeenAt: now, loads: 1 } } });
            timer ??= setTimeout(() => {
                flush().catch((error: unknown) => log(`writing the install probes failed: ${String(error)}`));
            }, FLUSH_MS);
            timer.unref();
        },
        list: async (intakeId) => {
            await ready;
            const all = merged(await document.read(), heard);
            return newestFirst(all[intakeId] ?? {}).map(([origin, probe]) => ({ origin, ...probe }));
        },
        flush,
    };
};
