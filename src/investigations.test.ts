import type { IntenticApi } from "@intentic/extension-api";
import { resetSandboxScope } from "@intentic/extension-api";
import { beforeEach, expect, test, vi } from "vitest";

// Investigate outlives the view that pressed it: its busy row and its refusal are module state, so a view mounted after
// the reader left and came back reads them, and a second press while the first is in flight runs nothing. A second
// window is a second copy of this module, which knows nothing of the first's press: the backend is what answers it with
// the run already on the issue (routes.test.ts).

interface Pending {
    readonly path: string;
    readonly resolve: (answer: unknown) => void;
    readonly reject: (cause: Error) => void;
}

const fakeHost = () => {
    const pending: Pending[] = [];
    const cards: { title: string; note?: string | undefined }[] = [];
    const api = {
        chat: {
            launchAgent: async (card: { title: string; note?: string }, start: () => Promise<unknown>) => {
                cards.push(card);
                return await start();
            },
        },
        backend: {
            json: (path: string) =>
                new Promise((resolve, reject) => {
                    pending.push({ path, resolve, reject });
                }),
        },
    };
    return { api: api as unknown as IntenticApi, pending, cards };
};

// A window: this module as a fresh copy, bound to its own host.
const openWindow = async (api: IntenticApi) => {
    vi.resetModules();
    const { bindHost } = await import(`./host`);
    bindHost(api);
    return await import(`./investigations`);
};

const ISSUE = { id: `abc123`, title: `TypeError: x` };
const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

beforeEach(resetSandboxScope);

test(`a press stays busy for the view that comes back, and a second press there starts nothing`, async () => {
    const { api, pending, cards } = fakeHost();
    const window = await openWindow(api);

    const pressed = window.investigate(ISSUE);
    await flush();
    // The view is gone and back: what it reads is the module's, not a component's.
    expect(window.isInvestigating(ISSUE.id)).toBe(true);
    expect(await window.investigate(ISSUE)).toBe(false);
    expect(pending).toHaveLength(1);
    expect(pending[0]?.path).toBe(`/issues/abc123/investigate`);
    expect(cards).toEqual([{ title: `Investigate: TypeError: x`, note: `Reading the report` }]);

    pending[0]?.resolve({ ok: true, conversationId: `bug-abc123-1` });
    expect(await pressed).toBe(true);
    expect(window.isInvestigating(ISSUE.id)).toBe(false);
});

test(`a refusal said after the reader left stays at the row until it is dismissed or pressed again`, async () => {
    const { api, pending } = fakeHost();
    const window = await openWindow(api);

    const pressed = window.investigate(ISSUE);
    await flush();
    pending[0]?.reject(new Error(`no model has allowance left`));
    await pressed;
    expect(window.investigationFailure(ISSUE.id)).toBe(`no model has allowance left`);
    expect(window.isInvestigating(ISSUE.id)).toBe(false);

    const again = window.investigate(ISSUE);
    expect(window.investigationFailure(ISSUE.id)).toBeUndefined();
    await flush();
    pending[1]?.resolve({ ok: true, conversationId: `bug-abc123-2` });
    await again;
    window.dismissInvestigationFailure(ISSUE.id);
    expect(window.investigationFailure(ISSUE.id)).toBeUndefined();
});

test(`a second window's press goes to the backend, which is what answers it with the first run`, async () => {
    const { api, pending } = fakeHost();
    const first = await openWindow(api);
    const second = await openWindow(api);

    void first.investigate(ISSUE);
    await flush();
    expect(second.isInvestigating(ISSUE.id)).toBe(false);
    void second.investigate(ISSUE);
    await flush();
    expect(pending).toHaveLength(2);
});

test(`a sandbox switch takes the press and its refusal off the next sandbox's inbox`, async () => {
    const { api, pending } = fakeHost();
    const window = await openWindow(api);

    const pressed = window.investigate(ISSUE);
    await flush();
    resetSandboxScope();
    expect(window.isInvestigating(ISSUE.id)).toBe(false);
    pending[0]?.reject(new Error(`refused`));
    await pressed;
    expect(window.investigationFailure(ISSUE.id)).toBeUndefined();
});
