import { investigationTitle, IssueStatusInputSchema, ISSUE_ID } from "../wire.ts";
import type { Caller, DaemonDoors } from "./api.ts";
import type { Intakes } from "./intakes.ts";
import type { InstallsStore } from "./installs.ts";
import { wakeBrief } from "./payload.ts";
import type { IssuesStore } from "./store.ts";

// The owner's side of the inbox, for this extension's views through /x/intentic.issues (2026-11-26, the daemon's /issues
// routes until then): read it, file a row away, forget one, see which sites loaded the reporter, or put an agent on one
// now. Nothing here creates an issue: reports arrive at the public door, which is what lets that door be reachable by
// strangers while this side is not.
//
// Who may: reading is anyone the sandbox lets through to this extension; changing a row or starting a turn is the
// maintainer's, as the daemon's routes held it. Investigate starts the turn AS the person who pressed it (the caller's
// assertion handed back to POST /agent), held to their access as it stands, rather than as this extension.

export interface RouteDeps {
    readonly store: IssuesStore;
    readonly intakes: Intakes;
    readonly installs: InstallsStore;
    readonly caller: (request: Request) => Caller | undefined;
    readonly asCaller: (caller: Caller) => DaemonDoors;
    readonly now: () => number;
}

const json = (body: unknown, status = 200): Response => Response.json(body, { status });

// A person at the maintainer floor or above, or nobody on a sandbox that runs without sign-in.
const mayChange = (caller: Caller | undefined): caller is Caller =>
    caller !== undefined && (caller.kind === `local` || (caller.kind === `person` && (caller.tier === `maintainer` || caller.tier === `owner`)));

const FORBIDDEN = `changing the issues inbox, or putting an agent on an issue, is for a maintainer of this sandbox`;

// A fresh conversation for a press: the issue's own wakes keep their thread, and a person's question is a turn of its
// own, which shows on the board under their name.
const conversationFor = (issueId: string, now: number): string => `bug-${issueId}-${now.toString(36)}`;

// The automation's own words, then the brief, as a wake carries them; `why` is "asked", which the prompt reads as the
// owner pressing Investigate.
const promptFor = (intakePrompt: string, payload: string): string =>
    `${intakePrompt}\n\n$AUTOMATION_PAYLOAD for this run, which the owner asked for by pressing Investigate on the issue:\n\n${payload}`;

export const issuesRoutes = (deps: RouteDeps) => {
    // One Investigate at a time per issue, from press to answer, whichever window or person pressed: a second press
    // waits for the first and then reads the row it left, so it answers the run the first started rather than starting
    // another. The view's own busy state was the only guard before (2026-12-16), and it was one view's: a press left
    // before the answer, a return, or a second window, each started a second investigator on the same bug.
    const pressing = new Map<string, Promise<unknown>>();
    const oneAtATime = <T>(id: string, work: () => Promise<T>): Promise<T> => {
        const next = (pressing.get(id) ?? Promise.resolve()).then(work, work);
        const settled = next.catch(() => undefined);
        pressing.set(id, settled);
        void settled.then(() => {
            if (pressing.get(id) === settled) {
                pressing.delete(id);
            }
        });
        return next;
    };

    const investigate = async (id: string, caller: Caller): Promise<Response> => {
        const issue = await deps.store.read(id);
        if (issue === undefined) {
            return json({ error: `no issue with that id` }, 404);
        }
        // An issue outlives its intake: a deleted automation is a real 409 here, the row itself still reads fine.
        const intake = await deps.intakes.get(issue.automationId);
        if (intake === undefined) {
            return json({ error: `the intake this arrived through no longer exists` }, 409);
        }
        // The mark goes on the row before the agent starts, so every window, and this backend after a restart, reads
        // the issue as being looked at from the moment of the press; a row someone is already on answers its run.
        const conversationId = conversationFor(issue.id, deps.now());
        const claim = await deps.store.claimRun(issue.id, conversationId, deps.now());
        if (claim === undefined) {
            return json({ error: `no issue with that id` }, 404);
        }
        if (!claim.claimed) {
            return json({ ok: true, conversationId: claim.conversationId, already: true });
        }
        const brief = wakeBrief(issue, `asked`);
        const refused = async (status: number, error: string): Promise<Response> => {
            await deps.store.releaseRun(issue.id, conversationId, claim.before);
            return json({ error }, status);
        };
        let started: Response;
        try {
            started = await deps.asCaller(caller).request(`/agent`, {
                method: `POST`,
                headers: { "content-type": `application/json` },
                body: JSON.stringify({
                    conversationId,
                    title: investigationTitle(issue),
                    prompt: promptFor(intake.prompt, brief.payload),
                    outsideWake: `a bug report`,
                }),
            });
        } catch (error) {
            return await refused(502, `the sandbox did not start the turn: ${error instanceof Error ? error.message : String(error)}`);
        }
        if (!started.ok) {
            return await refused(started.status === 403 ? 403 : 502, `the sandbox did not start the turn (${started.status}): ${(await started.text()).slice(0, 300)}`);
        }
        return json({ ok: true, conversationId });
    };

    return async (request: Request): Promise<Response | undefined> => {
        const { pathname } = new URL(request.url);
        const [, head, id, verb] = pathname.split(`/`);
        if (head === `issues` && id === undefined && request.method === `GET`) {
            return json(await deps.store.list());
        }
        if (head === `installs` && id !== undefined && verb === undefined && request.method === `GET`) {
            return json({ origins: await deps.installs.list(decodeURIComponent(id)) });
        }
        if (head !== `issues` || id === undefined || !ISSUE_ID.test(id)) {
            return undefined;
        }
        const caller = deps.caller(request);
        if (!mayChange(caller)) {
            return json({ error: FORBIDDEN }, 403);
        }
        if (verb === `status` && request.method === `POST`) {
            const input = IssueStatusInputSchema.safeParse(await request.json().catch(() => undefined));
            if (!input.success) {
                return json({ error: `a status is open, resolved or ignored` }, 400);
            }
            return (await deps.store.setStatus(id, input.data.status, deps.now())) === undefined ? json({ error: `no issue with that id` }, 404) : json({ ok: true });
        }
        if (verb === `investigate` && request.method === `POST`) {
            return oneAtATime(id, () => investigate(id, caller));
        }
        if (verb === undefined && request.method === `DELETE`) {
            return (await deps.store.remove(id)) ? json({ ok: true }) : json({ error: `no issue with that id` }, 404);
        }
        return undefined;
    };
};
