import { createHash, randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { PublicRouteVerification } from "@intentic/extension-api";
import { type IssueIngest, IssueIngestSchema, type IssuePublicConfig, type IssueReport, type IssueSender, ISSUES_DAILY_MAX_DEFAULT, ISSUES_ESCALATE_AFTER_DEFAULT } from "../wire.ts";
import { fingerprintOf } from "./fingerprint.ts";
import { type Intake, type Intakes, wakeWanted } from "./intakes.ts";
import type { InstallsStore } from "./installs.ts";
import type { IssuesStore } from "./store.ts";

// THE INTAKE (2026-11-26, the daemon's issues/intake.routes.ts until then): the reporter's script, an intake's public
// settings, and the report itself, served at this extension's public door (/door/intentic.issues/…, the manifest's
// `contributes.publicRoutes`). Only a call the daemon's own protections passed reaches here: the intake it names exists,
// listens on this extension's source and is switched on; a browser's Origin is on its list, or an app with none presented
// the intake's key; the caller's minute, the body's size, the day's ceiling for the door, and on `written` a solved proof
// of work. What is left is the intake's policy: which reports it takes without a proof, its own daily limit, grouping by
// fingerprint before anything costs money, and whether a report wakes anyone.
//
// Every report is a file write, only sometimes a turn, since nobody waits on a crashing page: the answer goes back before
// any wake, because the reporter's page may be seconds from unloading.

// The dialog's words when the owner set none.
const DEFAULT_TITLE = `Report a problem`;
const DEFAULT_PROMPT = `What went wrong?`;
const DEFAULT_THANKS = `Thanks, we have it. We will look into it.`;
// Intentic's brand orange, the Visitor chat's default too: unconfigured should still look like the product.
const DEFAULT_ACCENT = `#e47100`;

// Named field by field, so a setting added later stays private until it is listed here.
export const publicConfigOf = (intake: Intake): IssuePublicConfig => ({
    automationId: intake.id,
    title: intake.config.title ?? DEFAULT_TITLE,
    prompt: intake.config.prompt ?? DEFAULT_PROMPT,
    thanks: intake.config.thanks ?? DEFAULT_THANKS,
    askEmail: intake.config.askEmail ?? false,
    accent: intake.config.accent ?? DEFAULT_ACCENT,
    // A site that embedded a crash reporter meant to report crashes.
    captureCrashes: intake.config.captureCrashes ?? true,
    antiBot: intake.config.antiBot ?? `off`,
});

// What the door proved of a call, with the caller's network, which the SDK this is built against does not name yet.
export type Verified = PublicRouteVerification & { readonly network?: string | undefined };

export interface FilingDeps {
    readonly store: IssuesStore;
    readonly wake: (intake: Intake, issue: Awaited<ReturnType<IssuesStore[`record`]>>[`issue`], why: `new` | `recurring`, origin: string | undefined, network?: string) => Promise<void>;
    readonly log: (message: string) => void;
    readonly now: () => number;
}

export interface Arrival {
    // The intake it is filed under, when one is running; an account report with none files under `automationId` alone.
    readonly intake: Intake | undefined;
    readonly automationId: string;
    // What the fingerprint is keyed by besides the report: the intake, and for an account report its project too.
    readonly scope: string;
    readonly report: IssueReport;
    readonly origin?: string | undefined;
    // The network a browser's report came from, as the sandbox's hash of it (extension API 2.96.0; absent before).
    readonly network?: string | undefined;
    readonly sender?: IssueSender | undefined;
    readonly times?: number | undefined;
}

/** Records one arrival, and wakes the intake's agent when it is new or has grown past its step. Answers the issue's id. */
export const fileArrival = async (deps: FilingDeps, arrival: Arrival): Promise<string> => {
    // Grouping happens before anything costs money; randomUUID gives a written report its own issue, not a crash's.
    const id = fingerprintOf(arrival.scope, arrival.report, randomUUID());
    const outcome = await deps.store.record({
        id,
        automationId: arrival.automationId,
        report: arrival.report,
        origin: arrival.origin,
        sender: arrival.sender,
        times: arrival.times,
        now: deps.now(),
        escalateAfter: arrival.intake?.config.escalateAfter ?? ISSUES_ESCALATE_AFTER_DEFAULT,
    });
    // New always wakes; known only past its escalation step. The intake's filters apply here, after recording: everything
    // still lands in the inbox.
    const { intake } = arrival;
    if (intake !== undefined && wakeWanted(intake, arrival.report.kind, arrival.origin) && (outcome.fresh || outcome.escalated)) {
        void deps.wake(intake, outcome.issue, outcome.fresh ? `new` : `recurring`, arrival.origin, arrival.network).catch((error: unknown) => {
            deps.log(`waking an agent on issue ${id} (intake ${intake.id}) failed: ${error instanceof Error ? error.message : String(error)}`);
        });
    }
    return id;
};

// Each intake's own daily limit (its `dailyReportMax`), per UTC day and in memory: a restart forgets it. The door's own
// ceiling is coarser and the same for every intake.
export const dailyLimits = (now: () => number) => {
    const days = new Map<string, { readonly day: string; count: number }>();
    return (intakeId: string, max: number): boolean => {
        const day = new Date(now()).toISOString().slice(0, 10);
        const current = days.get(intakeId);
        const counted = current?.day === day ? current : { day, count: 0 };
        counted.count += 1;
        days.set(intakeId, counted);
        return counted.count > max;
    };
};

export interface IntakeDeps extends FilingDeps {
    readonly intakes: Intakes;
    readonly installs: InstallsStore;
    // This extension's checkout, where the built reporter sits.
    readonly extensionDir: string;
}

const json = (body: unknown, status = 200): Response => Response.json(body, { status });

// The reporter's bundle, read once and kept; a read failure is not cached, so an unbuilt checkout heals once built.
const sdkServer = (extensionDir: string) => {
    let cached: { readonly body: string; readonly etag: string } | undefined;
    return async (request: Request): Promise<Response> => {
        try {
            if (cached === undefined) {
                const body = await readFile(join(extensionDir, `dist`, `sdk.js`), `utf8`);
                cached = { body, etag: `"${createHash(`sha256`).update(body).digest(`hex`).slice(0, 32)}"` };
            }
        } catch {
            // JS, not 404, so the console names the problem; never a throw, since this must not be what breaks the page.
            return new Response(`console.error("[intentic] the bug reporter bundle is missing from the issues extension");`, {
                status: 500,
                headers: { "content-type": `application/javascript; charset=utf-8` },
            });
        }
        // Always revalidates: the URL is version-less and copied once, so a long max-age would pin a stale reporter.
        const headers = { "cache-control": `no-cache`, etag: cached.etag };
        if (request.headers.get(`if-none-match`) === cached.etag) {
            return new Response(null, { status: 304, headers });
        }
        return new Response(cached.body, { headers: { ...headers, "content-type": `application/javascript; charset=utf-8` } });
    };
};

// The body as the report door takes it, or the answer refusing it.
const ingestOf = async (request: Request): Promise<IssueIngest | Response> => {
    const raw: unknown = await request.json().catch(() => undefined);
    const parsed = IssueIngestSchema.safeParse(raw);
    return parsed.success ? parsed.data : json({ error: `invalid report body` }, 400);
};

/** The public routes' handler: what the daemon's door let through, by the declared route it landed on. */
export const intakeRoutes = (deps: IntakeDeps) => {
    const sdk = sdkServer(deps.extensionDir);
    const overDaily = dailyLimits(deps.now);

    // An intake's settings for its embed; also the install probe, since every page load asks for them. The door checks no
    // Origin on this route, so the probe hears a site that is not on the list too, the panel's most useful case.
    const config = async (intake: Intake, verified: Verified): Promise<Response> => {
        const { origin } = verified;
        const allowed = origin === undefined || intake.allowedOrigins.includes(origin);
        if (origin !== undefined) {
            deps.installs.record(intake.id, origin, allowed, deps.now());
        }
        return allowed ? json(publicConfigOf(intake)) : json({ error: `origin not allowed` }, 403);
    };

    const report = async (intake: Intake, request: Request, verified: Verified, proven: boolean): Promise<Response> => {
        const body = await ingestOf(request);
        if (body instanceof Response) {
            return body;
        }
        // A written report needs the puzzle when the intake asks for one; a crash never does, since a crash fires from a
        // dying page with nobody there to solve it. A proof binds the browser's own id, so it cannot be carried to another.
        if (body.report.kind === `report` && intake.config.antiBot === `pow` && !proven) {
            return json({ error: `bot check failed` }, 403);
        }
        if (proven && verified.proofOfWork?.caller !== body.clientId) {
            return json({ error: `bot check failed` }, 403);
        }
        if (overDaily(intake.id, intake.config.dailyReportMax ?? ISSUES_DAILY_MAX_DEFAULT)) {
            return json({ error: `this intake has reached today's limit` }, 429);
        }
        const id = await fileArrival(deps, { intake, automationId: intake.id, scope: intake.id, report: body.report, origin: verified.origin, network: verified.network });
        return json({ ok: true, id });
    };

    return async (request: Request, verified: Verified): Promise<Response | undefined> => {
        if (verified.route === `sdk.js`) {
            return sdk(request);
        }
        const intake = verified.automationId === undefined ? undefined : await deps.intakes.get(verified.automationId);
        if (intake === undefined) {
            return json({ error: `no bug intake with that id` }, 404);
        }
        switch (verified.route) {
            case `*/config`:
                return config(intake, verified);
            case `*/report`:
                return report(intake, request, verified, false);
            case `*/written`:
                return report(intake, request, verified, true);
            default:
                return undefined;
        }
    };
};
