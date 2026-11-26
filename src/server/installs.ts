import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { z } from "zod";
import type { IssueInstall } from "../wire.ts";

// Whether the reporter's script is actually loading, per site, to tell an intake nobody pasted apart from one whose site
// is not on its list. Kept where the daemon kept it until 2026-11-26 (`.intentic/records/issue-installs.json`, its
// store/installs.ts), in the same shape, so the record carries over: per intake, per origin, whether it was let in, when
// it last loaded and roughly how often. Counts are flushed on a timer rather than per page load; a restart loses at most
// that many seconds of them.

export const INSTALLS_FILE = `.intentic/records/issue-installs.json`;

const ProbeSchema = z.object({ allowed: z.boolean(), lastSeenAt: z.number(), loads: z.number() });
const InstallsFileSchema = z.record(z.string(), z.record(z.string(), ProbeSchema));
type InstallsFile = z.infer<typeof InstallsFileSchema>;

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

/** The probes under the workspace root `root`. */
export const fileInstallsStore = (root: string, log: (message: string) => void): InstallsStore => {
    const path = join(root, INSTALLS_FILE);
    let memory: InstallsFile | undefined;
    let timer: NodeJS.Timeout | undefined;
    let chain: Promise<unknown> = Promise.resolve();

    const load = async (): Promise<InstallsFile> => {
        try {
            return InstallsFileSchema.parse(JSON.parse(await readFile(path, `utf8`)));
        } catch {
            // Absent, or a file this build cannot read: a diagnostic, started again rather than refused.
            return {};
        }
    };

    // Every read and write in arrival order, so a panel opened right after a page load never reads ahead of its write.
    const serially = <T>(work: (all: InstallsFile) => T | Promise<T>): Promise<T> => {
        const next = chain.then(async () => {
            memory ??= await load();
            return work(memory);
        });
        chain = next.catch(() => undefined);
        return next;
    };

    const flush = (): Promise<void> =>
        serially(async (all) => {
            if (timer !== undefined) {
                clearTimeout(timer);
                timer = undefined;
            }
            await mkdir(dirname(path), { recursive: true });
            const temporary = `${path}.${process.pid}.tmp`;
            await writeFile(temporary, `${JSON.stringify(all, undefined, 2)}\n`);
            await rename(temporary, path);
        });

    return {
        record: (intakeId, origin, allowed, now) => {
            void serially((all) => {
                const origins = all[intakeId] ?? {};
                origins[origin] = { allowed, lastSeenAt: now, loads: (origins[origin]?.loads ?? 0) + 1 };
                const entries = Object.entries(origins);
                all[intakeId] =
                    entries.length <= MAX_ORIGINS_PER_INTAKE
                        ? origins
                        : Object.fromEntries(entries.toSorted(([, a], [, b]) => b.lastSeenAt - a.lastSeenAt).slice(0, MAX_ORIGINS_PER_INTAKE));
                timer ??= setTimeout(() => {
                    flush().catch((error: unknown) => log(`writing the install probes failed: ${String(error)}`));
                }, FLUSH_MS);
                timer.unref();
            });
        },
        list: (intakeId) =>
            serially((all) =>
                Object.entries(all[intakeId] ?? {})
                    .map(([origin, probe]) => ({ origin, ...probe }))
                    .toSorted((a, b) => b.lastSeenAt - a.lastSeenAt),
            ),
        flush,
    };
};
