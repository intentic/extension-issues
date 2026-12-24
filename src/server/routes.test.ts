import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import type { ExtensionCaller, Problem, ProblemAttempt, ProblemPress } from "@intentic/extension-api";
import type { AgentSummary } from "@intentic/sandbox-contract/schemas/agents";
import type { ListenerMessage } from "@intentic/sandbox-contract/protocol/doors/listener-protocol";
import { cameInAs } from "./came-in.ts";
import type { Intake } from "./intakes.ts";
import { issuesRoutes } from "./routes.ts";
import { fileIssuesStore } from "./store.ts";
import { wakeOn } from "./wake.ts";

// The views' side of the inbox: reading it is anyone's the sandbox lets through, changing it is the maintainer's, and
// Investigate puts an agent on a bug as the person who pressed it, through the sandbox's own desk.

const INTAKE: Intake = { id: `bugs`, enabled: true, prompt: `fix what broke`, allowedOrigins: [], config: {} };

type Who = Pick<ExtensionCaller, "kind"> & { readonly email?: string; readonly tier?: string };
// SAFETY: the members a route reads; the daemon mints the rest.
const callerOf = (who: Who): ExtensionCaller => ({ ...who, reaches: () => true, expiresAt: 2_000, assertion: `minted-by-the-daemon` }) as ExtensionCaller;

// SAFETY: the fields a stance is read off; the daemon's roster carries the rest.
const agentRow = (id: string, over: Partial<AgentSummary>): AgentSummary => ({ id, status: `idle`, updatedAt: 1, attention: {}, ...over }) as AgentSummary;

const setup = async () => {
    const store = fileIssuesStore(join(mkdtempSync(join(tmpdir(), `issues-routes-`)), `issues`));
    await store.record({ id: `abc123`, automationId: `bugs`, report: { kind: `crash`, message: `TypeError: x` }, now: 1_000, escalateAfter: 10 });
    const asked: { readonly problem: Problem; readonly press: ProblemPress | undefined }[] = [];
    const roster: AgentSummary[] = [];
    let answer: ProblemAttempt = { kind: `started`, conversationId: `bug-abc123`, attempt: 1 };
    let caller: ExtensionCaller | undefined;
    const routes = issuesRoutes({
        store,
        intakes: { all: async () => [INTAKE], get: async (id) => (id === INTAKE.id ? INTAKE : undefined) },
        installs: { record: () => undefined, list: async () => [{ origin: `https://shop.example`, allowed: true, lastSeenAt: 1, loads: 2 }], flush: async () => undefined },
        desk: {
            start: async (problem, press) => {
                asked.push({ problem, press });
                return answer;
            },
        },
        roster: async () => roster,
        caller: () => caller,
        now: () => 5_000,
    });
    const call = async (method: string, path: string, body?: unknown) => {
        const response = await routes(new Request(`http://backend${path}`, body === undefined ? { method } : { method, body: JSON.stringify(body) }));
        return { status: response?.status, body: (await response?.json()) as Record<string, unknown> };
    };
    return { store, asked, roster, call, answers: (next: ProblemAttempt) => (answer = next), as: (who: Who | undefined) => (caller = who === undefined ? undefined : callerOf(who)) };
};

test(`the inbox reads for anyone let through, and the install probes for an intake`, async () => {
    const { call } = await setup();
    expect(await call(`GET`, `/issues`)).toMatchObject({ status: 200, body: { issues: [{ id: `abc123`, count: 1 }], invalid: [] } });
    expect(await call(`GET`, `/installs/bugs`)).toMatchObject({ status: 200, body: { origins: [{ origin: `https://shop.example` }] } });
});

test(`a viewer cannot change a row or start a turn; a maintainer can`, async () => {
    const { call, as, asked } = await setup();
    as({ kind: `person`, email: `v@acme.test`, tier: `viewer` });
    expect((await call(`POST`, `/issues/abc123/status`, { status: `resolved` })).status).toBe(403);
    expect((await call(`POST`, `/issues/abc123/investigate`)).status).toBe(403);
    expect((await call(`DELETE`, `/issues/abc123`)).status).toBe(403);
    expect(asked).toEqual([]);

    as({ kind: `person`, email: `m@acme.test`, tier: `maintainer` });
    expect(await call(`POST`, `/issues/abc123/status`, { status: `resolved` })).toMatchObject({ status: 200 });
    expect((await call(`POST`, `/issues/nope00/status`, { status: `resolved` })).status).toBe(404);
    expect((await call(`POST`, `/issues/abc123/status`, { status: `investigating` })).status).toBe(400);
});

test(`Investigate asks the sandbox's desk as the person who pressed it, with the intake's words and the brief, and links the run`, async () => {
    const { call, as, asked, store } = await setup();
    as({ kind: `person`, email: `m@acme.test`, tier: `owner` });
    const pick = { agent: `claude`, model: `opus` };
    expect(await call(`POST`, `/issues/abc123/investigate`, { pick, mode: `start-over` })).toEqual({ status: 200, body: { conversationId: `bug-abc123` } });
    expect(asked).toHaveLength(1);
    // The turn is titled as the view's launch card is, so the one hands over to the other.
    expect(asked[0]?.problem).toMatchObject({ id: `bug-abc123`, title: `Investigate: TypeError: x`, outside: `a bug report`, parameters: [{ name: `issues.report`, value: `abc123` }] });
    expect(asked[0]?.problem.brief).toMatch(/^fix what broke\n\n/u);
    expect(asked[0]?.problem.brief).toContain(`"why":"asked"`);
    expect(asked[0]?.press).toMatchObject({ as: { assertion: `minted-by-the-daemon` }, pick, mode: `start-over` });
    expect(await store.read(`abc123`)).toMatchObject({ status: `investigating`, runs: [{ conversationId: `bug-abc123`, atCount: 1 }] });
});

// Bug 8 of the 2026-12-23 audit: nothing took `investigating` back, so the row stayed somebody's for good.
test(`a run that ended frees its row, and the next press goes back to the desk instead of answering the dead run`, async () => {
    const { call, as, asked, roster } = await setup();
    as({ kind: `local` });
    await call(`POST`, `/issues/abc123/investigate`);
    roster.push(agentRow(`bug-abc123`, { status: `running` }));
    expect((await call(`GET`, `/issues`)).body).toMatchObject({ issues: [{ agent: { conversationId: `bug-abc123`, stance: `working`, ongoing: true } }] });

    roster[0] = agentRow(`bug-abc123`, { status: `error` });
    expect((await call(`GET`, `/issues`)).body).toMatchObject({ issues: [{ agent: { conversationId: `bug-abc123`, stance: `ended`, ongoing: false } }] });
    await call(`POST`, `/issues/abc123/investigate`);
    expect(asked).toHaveLength(2);
});

test(`a press on a bug whose woken agent is still at it answers that agent, and starts nothing`, async () => {
    const { call, as, asked, roster, store } = await setup();
    await store.noteRun(`abc123`, `woken-by-report`, 2_000);
    roster.push(agentRow(`woken-by-report`, { status: `running` }));
    as({ kind: `person`, email: `m@acme.test`, tier: `maintainer` });
    expect(await call(`POST`, `/issues/abc123/investigate`)).toEqual({ status: 200, body: { conversationId: `woken-by-report` } });
    expect(asked).toEqual([]);
});

test(`the agent the desk says is already on it is answered; a start it refuses leaves the row as it stood`, async () => {
    const { call, as, answers, store } = await setup();
    as({ kind: `local` });
    answers({ kind: `busy`, conversationId: `bug-abc123`, reason: `An agent is already working on this.` });
    expect(await call(`POST`, `/issues/abc123/investigate`)).toEqual({ status: 200, body: { conversationId: `bug-abc123` } });
    answers({ kind: `refused`, reason: `no model has allowance left` });
    expect(await call(`POST`, `/issues/abc123/investigate`)).toEqual({ status: 424, body: { error: `no model has allowance left` } });
    const after = await store.read(`abc123`);
    expect(after).toMatchObject({ status: `open`, statusAt: 1_000 });
    expect(after?.runs).toBeUndefined();
});

test(`an issue whose intake is gone cannot be investigated, and says why`, async () => {
    const { call, as, store } = await setup();
    await store.record({ id: `orphan1`, automationId: `deleted`, report: { kind: `crash`, message: `x` }, now: 1_000, escalateAfter: 10 });
    as({ kind: `local` });
    expect(await call(`POST`, `/issues/orphan1/investigate`)).toMatchObject({ status: 409, body: { error: `the intake this arrived through no longer exists` } });
});

// The wake goes through the sandbox's listener door, one thread per issue, and the conversation it answers is the row's.
test(`a wake is one listener message on the issue's own thread, carrying the brief, and links the conversation it opened`, async () => {
    const { store } = await setup();
    const heard: ListenerMessage[] = [];
    let stampedFirst = false;
    const desk = {
        wake: async (message: ListenerMessage) => {
            heard.push(message);
            // Before anyone answers: a crash loop whose wake waits must not queue another per browser.
            stampedFirst = (await store.read(`abc123`))?.firedAt === 1;
            return `conv-1`;
        },
    };
    await wakeOn({ desk, store }, INTAKE, (await store.read(`abc123`))!, `new`, `https://shop.example`);
    expect(heard).toHaveLength(1);
    expect(heard[0]).toMatchObject({
        provider: `issues`,
        type: `crash`,
        channelId: `https://shop.example`,
        thread: `abc123`,
        // The intake it came through, so no other intake is woken by it.
        automationId: `bugs`,
        author: { id: `https://shop.example`, name: `Crash` },
        content: `TypeError: x`,
        extra: { issue: `abc123`, why: `new`, count: 1, untrusted: { message: `TypeError: x` } },
        item: { id: `abc123` },
        // What an agent may flag of an anonymous report: itself, no network the door named none of.
        parameters: [{ name: `issues.report`, value: `abc123`, what: `Bug report`, shown: `TypeError: x`, size: `one` }],
    });
    expect(stampedFirst).toBe(true);
    expect(await store.read(`abc123`)).toMatchObject({ status: `investigating`, firedAt: 1, runs: [{ conversationId: `conv-1` }] });
});

test(`a report came in as its network's own hash too, and one another account's sandbox sent as that sandbox, never blockable on your own account`, () => {
    const issue = { id: `abc123`, title: `T` };
    const who = (over: Partial<Parameters<typeof cameInAs>[0]>, network?: string) => cameInAs({ ...issue, ...over }, network).map(({ name, value, trusted }) => `${name}=${value}${trusted === undefined ? `` : ` trusted`}`);
    expect(who({}, `ab12cd`)).toEqual([`issues.report=abc123`, `web.network=ab12cd`]);
    const sender = { sandboxId: `sbx-1`, sandboxName: `Shop`, project: `github.com/acme/shop` };
    expect(who({ sender })).toEqual([`issues.report=abc123`, `issues.sandbox=sbx-1 trusted`]);
    expect(who({ sender: { ...sender, crossesOrg: { from: { id: `o1`, name: `Other` } } } })).toEqual([`issues.report=abc123`, `issues.sandbox=sbx-1`]);
});

test(`a wake nobody took keeps the count it was decided at and links nothing`, async () => {
    const { store } = await setup();
    await wakeOn({ desk: { wake: async () => undefined }, store }, INTAKE, (await store.read(`abc123`))!, `new`, undefined);
    expect(await store.read(`abc123`)).toMatchObject({ status: `open`, firedAt: 1 });
    expect((await store.read(`abc123`))?.runs).toBeUndefined();
});
