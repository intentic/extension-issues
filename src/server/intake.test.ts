import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import type { IssueReport, IssueSummary } from "../wire.ts";
import { ACCOUNT_REPORTS_ID, accountReports } from "./account.ts";
import type { AutomationFire } from "@intentic/extension-api";
import { intakeRoutes, type Verified } from "./intake.ts";
import type { Intake, Intakes } from "./intakes.ts";
import type { InstallsStore } from "./installs.ts";
import { fileIssuesStore } from "./store.ts";

// The intake as the daemon's door hands it over: what matters is that the intake's own policy holds after admission
// (which reports need the puzzle, its daily limit, grouping before anything costs money, waking only on new or
// escalated), and that an account report keeps the sender the daemon vouched for.

const SITE = `https://shop.example`;

const intake = (over: Partial<Intake> = {}): Intake => ({
    id: `bugs`,
    enabled: true,
    prompt: `fix it`,
    allowedOrigins: [SITE],
    config: {},
    ...over,
});

const setup = (intakes: readonly Intake[] = [intake()]) => {
    const store = fileIssuesStore(join(mkdtempSync(join(tmpdir(), `issues-intake-`)), `issues`));
    const wakes: { readonly intake: string; readonly issue: IssueSummary; readonly why: string; readonly origin: string | undefined; readonly network: string | undefined }[] = [];
    const installs: { readonly intake: string; readonly origin: string; readonly allowed: boolean }[] = [];
    const installsStore: InstallsStore = {
        record: (intakeId, origin, allowed) => installs.push({ intake: intakeId, origin, allowed }),
        list: async () => [],
        flush: async () => undefined,
    };
    const lookup: Intakes = { all: async () => intakes, get: async (id) => intakes.find((each) => each.id === id) };
    const filing = {
        store,
        log: () => undefined,
        now: () => 1_000,
        wake: async (woken: Intake, issue: IssueSummary, why: `new` | `recurring`, origin: string | undefined, network?: string) => {
            wakes.push({ intake: woken.id, issue, why, origin, network });
        },
    };
    const door = intakeRoutes({ ...filing, intakes: lookup, installs: installsStore, extensionDir: `/nonexistent` });
    const call = async (route: string, body?: unknown, verified: Partial<Verified> = {}) => {
        const request = new Request(`http://backend/door/x`, body === undefined ? {} : { method: `POST`, body: JSON.stringify(body) });
        const response = await door(request, { route, automationId: `bugs`, origin: SITE, at: 1_000, ...verified });
        return { status: response?.status, body: (await response?.json()) as Record<string, unknown> };
    };
    return { store, wakes, installs, call, account: accountReports({ ...filing, intakes: lookup }) };
};

const crash = (over: Partial<IssueReport> = {}): IssueReport => ({ kind: `crash`, message: `TypeError: x is not a function`, ...over });

test(`a crash is filed under its fingerprint and wakes once; the same crash again only counts`, async () => {
    const { call, wakes, store } = setup();
    const first = await call(`*/report`, { report: crash(), clientId: `browser-1` });
    expect(first).toMatchObject({ status: 200, body: { ok: true } });
    const second = await call(`*/report`, { report: crash(), clientId: `browser-2` });
    expect(second.body[`id`]).toBe(first.body[`id`]);
    expect(wakes.map((wake) => [wake.why, wake.origin])).toEqual([[`new`, SITE]]);
    expect(await store.read(String(first.body[`id`]))).toMatchObject({ count: 2, automationId: `bugs`, origin: SITE });
});

test(`the network the door named goes with the wake`, async () => {
    const { wakes, call } = setup();
    await call(`*/report`, { report: crash(), clientId: `browser-1` }, { network: `ab12cd` });
    expect(wakes).toMatchObject([{ network: `ab12cd` }]);
});

test(`a written report needs the puzzle when the intake asks for one, and the proof must be the browser's own`, async () => {
    const { call } = setup([intake({ config: { antiBot: `pow` } })]);
    const written = { report: { kind: `report`, message: `checkout froze`, description: `it froze` }, clientId: `browser-1` };
    expect((await call(`*/report`, written)).status).toBe(403);
    expect((await call(`*/written`, written, { proofOfWork: { caller: `browser-2` } })).status).toBe(403);
    expect((await call(`*/written`, written, { proofOfWork: { caller: `browser-1` } })).status).toBe(200);
    // A crash never waits on a puzzle: it fires from a dying page.
    expect((await call(`*/report`, { report: crash(), clientId: `browser-1` })).status).toBe(200);
});

test(`an intake's own daily limit refuses past it`, async () => {
    const { call } = setup([intake({ config: { dailyReportMax: 1 } })]);
    expect((await call(`*/report`, { report: crash(), clientId: `b` })).status).toBe(200);
    expect(await call(`*/report`, { report: crash(), clientId: `b` })).toMatchObject({ status: 429, body: { error: `this intake has reached today's limit` } });
});

test(`a body that is not a report is refused before anything is written`, async () => {
    const { call, store } = setup();
    expect((await call(`*/report`, { report: { kind: `crash` }, clientId: `b` })).status).toBe(400);
    expect((await store.list()).issues).toEqual([]);
});

// The probe is how a site owner tells "never pasted" from "pasted on a site that is not on the list".
test(`the settings answer a listed site and record the load; an unlisted one is refused and recorded too`, async () => {
    const { call, installs } = setup();
    expect(await call(`*/config`)).toMatchObject({ status: 200, body: { automationId: `bugs`, antiBot: `off`, captureCrashes: true } });
    expect((await call(`*/config`, undefined, { origin: `https://elsewhere.example` })).status).toBe(403);
    expect(installs).toEqual([
        { intake: `bugs`, origin: SITE, allowed: true },
        { intake: `bugs`, origin: `https://elsewhere.example`, allowed: false },
    ]);
});

test(`an intake narrowed to one kind or one site records everything and wakes only for what it names`, async () => {
    const { call, wakes, store } = setup([intake({ eventType: `report` })]);
    await call(`*/report`, { report: crash(), clientId: `b` });
    expect(wakes).toEqual([]);
    expect((await store.list()).issues).toHaveLength(1);
});

const fire = (payload: unknown): AutomationFire => ({
    id: `f1`,
    automationId: ACCOUNT_REPORTS_ID,
    handler: `account-report`,
    firedAt: 1_000,
    coalesced: 0,
    payload: JSON.stringify(payload),
    prompt: ``,
});

const SENDER = { sandboxId: `aaaaaaaaaaaa`, sandboxName: `ops`, project: `github.com/acme/app`, conversationId: `brave-fox-1a2b` };

test(`an account report is filed under the first intake switched on, with the sender the daemon vouched for, and wakes it`, async () => {
    const { account, store, wakes } = setup([intake({ id: `off`, enabled: false }), intake()]);
    await account(fire({ report: { kind: `detection`, message: `GET /api/orders answered 500` }, times: 3, sender: SENDER }));
    const [issue] = (await store.list()).issues;
    expect(issue).toMatchObject({ automationId: `bugs`, count: 3, sender: SENDER });
    expect(issue?.origin).toBeUndefined();
    expect(wakes.map((wake) => [wake.intake, wake.why])).toEqual([[`bugs`, `new`]]);
});

test(`with no intake running an account report is still recorded, under "account", and wakes nobody`, async () => {
    const { account, store, wakes } = setup([]);
    await account(fire({ report: { kind: `detection`, message: `GET /api/orders answered 500` }, times: 1, sender: SENDER }));
    expect((await store.list()).issues).toMatchObject([{ automationId: ACCOUNT_REPORTS_ID, sender: SENDER }]);
    expect(wakes).toEqual([]);
});

// The project is part of the key, so one message about two projects stays two issues.
test(`one problem reported about two projects is two issues`, async () => {
    const { account, store } = setup([]);
    const report = { kind: `detection`, message: `GET /api/orders answered 500` };
    await account(fire({ report, times: 1, sender: SENDER }));
    await account(fire({ report, times: 1, sender: { ...SENDER, project: `github.com/acme/other` } }));
    expect((await store.list()).issues).toHaveLength(2);
});

test(`an account report that is not one is refused, so the sender keeps it`, async () => {
    const { account } = setup();
    await expect(account(fire({ report: { kind: `report`, message: `x` }, times: 1, sender: SENDER }))).rejects.toThrow();
});
