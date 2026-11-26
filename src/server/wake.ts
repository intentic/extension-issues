import { randomUUID } from "node:crypto";
import type { IssueSummary } from "../wire.ts";
import type { DaemonDoors } from "./api.ts";
import { type Intake, ISSUES_PROVIDER } from "./intakes.ts";
import { wakeBrief } from "./payload.ts";
import type { IssuesStore } from "./store.ts";

// WAKING AN AGENT ON AN ISSUE (2026-11-26): through this extension's own listener source, the way any chat extension's
// gateway wakes its automations, so the sandbox's scheduler decides, not this backend. The daemon's listener door
// (POST /listeners/issues/dispatch, reached by the extension that owns the `issues` listener and no other) runs the
// message through the automation's filters, the owner's admission floor for a stranger's report (the listener declares
// `strangers: "report"`, held for approval unless the owner says otherwise), the day's ceiling, held wakes and the fire
// journal. One thread per issue (`thread` is its fingerprint), so a recurrence continues the conversation the issue
// already has for a week, and a message while its turn runs goes into that turn.
//
// The brief rides in `extra`, the board's title is the lead and the headline (`author.name`, `content`), as the daemon
// titled it when the wake was its own. The message names the intake it came through (`automationId`, extension API
// 2.54.0), so it wakes that intake's automation alone, never another listening to every site. The answer is streamed
// back per automation: the conversation the turn opened is linked on the row, and so is the one a wake held for a person
// will run in (the held frame's `heldWake`), as the daemon's own wake linked it, its count stamped then, escalation's
// memory, so a crash loop waiting on the owner does not queue a card per browser.

// How long a wake queued behind this intake's other turns is followed for the conversation it opens.
const QUEUED_FOLLOW_MS = 60 * 60_000;

interface Frame {
    readonly automationId?: string;
    readonly opened?: { readonly conversationId?: string };
    readonly held?: string;
    // The held wake, and the conversation it runs in once a person lets it (a daemon from before 2.54.0 sends none).
    readonly heldWake?: { readonly id?: string; readonly conversationId?: string };
    readonly queued?: string;
    readonly steered?: boolean;
    readonly failed?: string;
    readonly end?: boolean;
}

export interface WakeDeps {
    readonly daemon: DaemonDoors;
    readonly store: IssuesStore;
    readonly log: (message: string) => void;
}

// Who the message is from, as the listener door counts senders: the site, the sandbox of the account that reported it,
// or an app with no origin. Never the browser: the sender roster records each, and a browser is nobody's to name.
const authorId = (issue: IssueSummary, origin: string | undefined): string => issue.sender?.sandboxId ?? origin ?? `app`;

const frameOf = (line: string): Frame | undefined => {
    try {
        return JSON.parse(line) as Frame;
    } catch {
        return undefined;
    }
};

// Reads the dispatch's frames for one intake until they say what became of its wake, then lets the stream go; the turn
// itself runs on regardless.
const follow = async (deps: WakeDeps, response: Response, intake: Intake, issueId: string): Promise<void> => {
    const reader = response.body?.getReader();
    if (reader === undefined) {
        return;
    }
    const decoder = new TextDecoder();
    const deadline = Date.now() + QUEUED_FOLLOW_MS;
    let buffer = ``;
    try {
        for (let chunk = await reader.read(); !chunk.done && Date.now() < deadline; chunk = await reader.read()) {
            buffer += decoder.decode(chunk.value, { stream: true });
            const lines = buffer.split(`\n`);
            buffer = lines.pop() ?? ``;
            for (const frame of lines.map(frameOf)) {
                if (frame === undefined || frame.automationId !== intake.id) {
                    continue;
                }
                if (frame.opened?.conversationId !== undefined) {
                    await deps.store.noteRun(issueId, frame.opened.conversationId, Date.now());
                    return;
                }
                if (frame.held !== undefined) {
                    // Linked now, as the daemon's own wake did: a held wake runs in its thread's conversation once let.
                    const conversationId = frame.heldWake?.conversationId;
                    await (conversationId === undefined ? deps.store.noteHeld(issueId) : deps.store.noteRun(issueId, conversationId, Date.now()));
                    return;
                }
                if (frame.queued !== undefined) {
                    // Decided, and waiting on this intake's other turns: stamped now, linked if it opens while followed.
                    await deps.store.noteHeld(issueId);
                }
                if (frame.failed !== undefined) {
                    deps.log(`the wake for issue ${issueId} failed: ${frame.failed}`);
                }
                if (frame.steered === true || frame.end === true) {
                    return;
                }
            }
        }
    } finally {
        await reader.cancel().catch(() => undefined);
    }
};

/** Wakes the intake's agent on an issue: new, grown past its escalation step, or recurring after a fix. */
export const wakeOn = async (deps: WakeDeps, intake: Intake, issue: IssueSummary, why: `new` | `recurring`, origin: string | undefined): Promise<void> => {
    const brief = wakeBrief(issue, why);
    const id = randomUUID();
    const message = {
        provider: ISSUES_PROVIDER,
        type: issue.kind,
        id,
        // The site, as the intake's channel filter names it; an app has none.
        channelId: origin ?? ``,
        thread: issue.id,
        // The intake it came through hears it, and no other.
        automationId: intake.id,
        author: { id: authorId(issue, origin), name: brief.lead },
        content: issue.title,
        timestamp: new Date().toISOString(),
        extra: JSON.parse(brief.payload) as Record<string, unknown>,
    };
    const response = await deps.daemon.request(`/listeners/${ISSUES_PROVIDER}/dispatch?stream=1`, {
        method: `POST`,
        headers: { "content-type": `application/json`, "idempotency-key": id },
        body: JSON.stringify(message),
    });
    if (!response.ok) {
        throw new Error(`the sandbox refused the wake (${response.status}): ${(await response.text()).slice(0, 300)}`);
    }
    await follow(deps, response, intake, issue.id);
};
