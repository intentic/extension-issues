import type { ExtensionCaller, ProblemDesk } from "@intentic/extension-api";
import { type InvestigateRequest, InvestigateRequestSchema, investigationTitle, IssueStatusInputSchema, ISSUE_ID } from "../wire.ts";
import { agentOn, type Roster, withAgents } from "./agents.ts";
import { cameInAs } from "./came-in.ts";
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
// maintainer's, as the daemon's routes held it. Investigate goes through the sandbox's own desk (`api.problems`) as the
// person who pressed it, held to their access: one agent per issue, continued or started over, on the job this manifest
// declares, whichever window or person pressed.

export interface RouteDeps {
    readonly store: IssuesStore;
    readonly intakes: Intakes;
    readonly installs: InstallsStore;
    readonly desk: Pick<ProblemDesk, `start`>;
    readonly roster: Roster;
    readonly caller: (request: Request) => ExtensionCaller | undefined;
    readonly now: () => number;
}

const json = (body: unknown, status = 200): Response => Response.json(body, { status });

// A person at the maintainer floor or above, or nobody on a sandbox that runs without sign-in.
const mayChange = (caller: ExtensionCaller | undefined): caller is ExtensionCaller =>
    caller !== undefined && (caller.kind === `local` || (caller.kind === `person` && (caller.tier === `maintainer` || caller.tier === `owner`)));

const FORBIDDEN = `changing the issues inbox, or putting an agent on an issue, is for a maintainer of this sandbox`;

// The automation's own words, then the brief, as a wake carries them; `why` is "asked", which the prompt reads as the
// owner pressing Investigate.
const promptFor = (intakePrompt: string, payload: string): string =>
    `${intakePrompt}\n\n$AUTOMATION_PAYLOAD for this run, which the owner asked for by pressing Investigate on the issue:\n\n${payload}`;

// What an investigation that ended without settling the bug is told, in the conversation it already has.
const NUDGE = `This bug is still open in the inbox, and this conversation is the attempt at it: your earlier turn ended without settling it. Carry on from where you left off: reproduce it, fix the cause and run the repo's own checks, or say in one line why it is not worth a change.`;

export const issuesRoutes = (deps: RouteDeps) => {
    const investigate = async (id: string, press: InvestigateRequest, caller: ExtensionCaller): Promise<Response> => {
        const issue = await deps.store.read(id);
        if (issue === undefined) {
            return json({ error: `no issue with that id` }, 404);
        }
        // An issue outlives its intake: a deleted automation is a real 409 here, the row itself still reads fine.
        const intake = await deps.intakes.get(issue.automationId);
        if (intake === undefined) {
            return json({ error: `the intake this arrived through no longer exists` }, 409);
        }
        // An agent a report woke runs in its own thread, which the desk does not know as an attempt at this issue.
        const on = agentOn(issue, await deps.roster());
        if (on?.ongoing === true) {
            return json({ conversationId: on.conversationId });
        }
        const problem = {
            id: `bug-${issue.id}`,
            title: investigationTitle(issue),
            brief: promptFor(intake.prompt, wakeBrief(issue, `asked`).payload),
            nudge: NUDGE,
            outside: `a bug report`,
            // Recorded as what this agent was put on, so it may flag whoever sent it.
            parameters: cameInAs(issue, undefined),
        };
        const attempt = await deps.desk.start(problem, { as: caller, ...press });
        if (attempt.kind === `refused`) {
            // Never a 5xx, which the editor reads as the sandbox itself being down.
            return json({ error: attempt.reason }, 424);
        }
        if (attempt.kind === `started`) {
            await deps.store.noteRun(issue.id, attempt.conversationId, deps.now());
        }
        return json({ conversationId: attempt.conversationId });
    };

    return async (request: Request): Promise<Response | undefined> => {
        const { pathname } = new URL(request.url);
        const [, head, id, verb] = pathname.split(`/`);
        if (head === `issues` && id === undefined && request.method === `GET`) {
            const [{ issues, invalid }, roster] = await Promise.all([deps.store.list(), deps.roster()]);
            return json({ issues: withAgents(issues, roster), invalid });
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
            const press = InvestigateRequestSchema.safeParse(await request.json().catch(() => ({})));
            return press.success ? investigate(id, press.data, caller) : json({ error: `an investigation names an optional pick, mode and booking` }, 400);
        }
        if (verb === undefined && request.method === `DELETE`) {
            return (await deps.store.remove(id)) ? json({ ok: true }) : json({ error: `no issue with that id` }, 404);
        }
        return undefined;
    };
};
