import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import type { Caller, CallerWho, DaemonDoors } from "./api.ts";
import type { Intake } from "./intakes.ts";
import { issuesRoutes } from "./routes.ts";
import { fileIssuesStore } from "./store.ts";
import { wakeOn } from "./wake.ts";

// The views' side of the inbox: reading it is anyone's the sandbox lets through, changing it is the maintainer's, and
// Investigate starts its turn as the person who pressed it, through the daemon, never as this extension.

const INTAKE: Intake = { id: `bugs`, enabled: true, prompt: `fix what broke`, allowedOrigins: [], config: {} };

const callerOf = (who: CallerWho): Caller => ({ ...who, reaches: () => true, expiresAt: 2_000, assertion: `minted-by-the-daemon` });

const setup = async () => {
    const store = fileIssuesStore(join(mkdtempSync(join(tmpdir(), `issues-routes-`)), `issues`));
    await store.record({ id: `abc123`, automationId: `bugs`, report: { kind: `crash`, message: `TypeError: x` }, now: 1_000, escalateAfter: 10 });
    const started: { readonly as: string; readonly path: string; readonly body: Record<string, unknown> }[] = [];
    let caller: Caller | undefined;
    const routes = issuesRoutes({
        store,
        intakes: { all: async () => [INTAKE], get: async (id) => (id === INTAKE.id ? INTAKE : undefined) },
        installs: { record: () => undefined, list: async () => [{ origin: `https://shop.example`, allowed: true, lastSeenAt: 1, loads: 2 }], flush: async () => undefined },
        caller: () => caller,
        asCaller: (as): DaemonDoors => ({
            request: async (path, init) => {
                started.push({ as: as.assertion, path, body: JSON.parse(String(init?.body)) as Record<string, unknown> });
                return Response.json({ state: `started` });
            },
            json: async () => undefined as never,
        }),
        now: () => 5_000,
    });
    const call = async (method: string, path: string, body?: unknown) => {
        const response = await routes(new Request(`http://backend${path}`, body === undefined ? { method } : { method, body: JSON.stringify(body) }));
        return { status: response?.status, body: (await response?.json()) as Record<string, unknown> };
    };
    return { store, started, call, as: (who: CallerWho | undefined) => (caller = who === undefined ? undefined : callerOf(who)) };
};

test(`the inbox reads for anyone let through, and the install probes for an intake`, async () => {
    const { call } = await setup();
    expect(await call(`GET`, `/issues`)).toMatchObject({ status: 200, body: { issues: [{ id: `abc123`, count: 1 }], invalid: [] } });
    expect(await call(`GET`, `/installs/bugs`)).toMatchObject({ status: 200, body: { origins: [{ origin: `https://shop.example` }] } });
});

test(`a viewer cannot change a row or start a turn; a maintainer can`, async () => {
    const { call, as, started } = await setup();
    as({ kind: `person`, email: `v@acme.test`, tier: `viewer` });
    expect((await call(`POST`, `/issues/abc123/status`, { status: `resolved` })).status).toBe(403);
    expect((await call(`POST`, `/issues/abc123/investigate`)).status).toBe(403);
    expect((await call(`DELETE`, `/issues/abc123`)).status).toBe(403);
    expect(started).toEqual([]);

    as({ kind: `person`, email: `m@acme.test`, tier: `maintainer` });
    expect(await call(`POST`, `/issues/abc123/status`, { status: `resolved` })).toMatchObject({ status: 200 });
    expect((await call(`POST`, `/issues/nope00/status`, { status: `resolved` })).status).toBe(404);
    expect((await call(`POST`, `/issues/abc123/status`, { status: `investigating` })).status).toBe(400);
});

test(`Investigate starts the turn as the person who pressed it, with the intake's words and the brief, and links it`, async () => {
    const { call, as, started, store } = await setup();
    as({ kind: `person`, email: `m@acme.test`, tier: `owner` });
    const answer = await call(`POST`, `/issues/abc123/investigate`);
    expect(answer.status).toBe(200);
    expect(started).toHaveLength(1);
    expect(started[0]).toMatchObject({ as: `minted-by-the-daemon`, path: `/agent`, body: { conversationId: answer.body[`conversationId`] } });
    expect(String(started[0]?.body[`prompt`])).toMatch(/^fix what broke\n\n/u);
    expect(String(started[0]?.body[`prompt`])).toContain(`"why":"asked"`);
    expect(await store.read(`abc123`)).toMatchObject({ status: `investigating`, runs: [{ conversationId: answer.body[`conversationId`], atCount: 1 }] });
});

test(`an issue whose intake is gone cannot be investigated, and says why`, async () => {
    const { call, as, store } = await setup();
    await store.record({ id: `orphan1`, automationId: `deleted`, report: { kind: `crash`, message: `x` }, now: 1_000, escalateAfter: 10 });
    as({ kind: `local` });
    expect(await call(`POST`, `/issues/orphan1/investigate`)).toMatchObject({ status: 409, body: { error: `the intake this arrived through no longer exists` } });
});

// The wake goes through the sandbox's listener door, one thread per issue, and the frames it streams back decide what
// the row remembers.
const dispatching = (frames: readonly object[]) => {
    const sent: { readonly path: string; readonly headers: Headers; readonly body: Record<string, unknown> }[] = [];
    const daemon: DaemonDoors = {
        request: async (path, init) => {
            sent.push({ path, headers: new Headers(init?.headers), body: JSON.parse(String(init?.body)) as Record<string, unknown> });
            return new Response(frames.map((frame) => `${JSON.stringify(frame)}\n`).join(``), { headers: { "content-type": `application/x-ndjson` } });
        },
        json: async () => undefined as never,
    };
    return { sent, daemon };
};

test(`a wake is one listener message on the issue's own thread, carrying the brief, and links the turn it opened`, async () => {
    const { store } = await setup();
    const { sent, daemon } = dispatching([
        { automationId: `other`, opened: { conversationId: `not-ours` } },
        { automationId: `bugs`, opened: { conversationId: `conv-1` } },
    ]);
    const issue = await store.read(`abc123`);
    await wakeOn({ daemon, store, log: () => undefined }, INTAKE, issue!, `new`, `https://shop.example`);
    expect(sent[0]?.path).toBe(`/listeners/issues/dispatch?stream=1`);
    expect(sent[0]?.headers.get(`idempotency-key`)).toBe(String(sent[0]?.body[`id`]));
    expect(sent[0]?.body).toMatchObject({
        provider: `issues`,
        type: `crash`,
        channelId: `https://shop.example`,
        thread: `abc123`,
        // The intake it came through, so no other intake is woken by it.
        automationId: `bugs`,
        author: { id: `https://shop.example`, name: `Crash` },
        content: `TypeError: x`,
        extra: { issue: `abc123`, why: `new`, count: 1, untrusted: { message: `TypeError: x` } },
    });
    expect(await store.read(`abc123`)).toMatchObject({ status: `investigating`, firedAt: 1, runs: [{ conversationId: `conv-1` }] });
});

test(`a wake held for the owner links the conversation it will run in, as the daemon's own wake did`, async () => {
    const { store } = await setup();
    const { daemon } = dispatching([
        { automationId: `bugs`, held: `waiting for your approval`, heldWake: { id: `held-1`, conversationId: `conv-held` } },
        { automationId: `bugs`, end: true },
    ]);
    await wakeOn({ daemon, store, log: () => undefined }, INTAKE, (await store.read(`abc123`))!, `new`, undefined);
    expect(await store.read(`abc123`)).toMatchObject({ status: `investigating`, firedAt: 1, runs: [{ conversationId: `conv-held` }] });
});

test(`a wake held by a daemon that names no conversation stamps the count it was decided at and links nothing yet`, async () => {
    const { store } = await setup();
    const { daemon } = dispatching([{ automationId: `bugs`, held: `waiting for your approval` }, { automationId: `bugs`, end: true }]);
    await wakeOn({ daemon, store, log: () => undefined }, INTAKE, (await store.read(`abc123`))!, `new`, undefined);
    expect(await store.read(`abc123`)).toMatchObject({ status: `open`, firedAt: 1 });
    expect((await store.read(`abc123`))?.runs).toBeUndefined();
});
