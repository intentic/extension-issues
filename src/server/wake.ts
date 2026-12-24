import type { ProblemDesk } from "@intentic/extension-api";
import { randomUUID } from "node:crypto";
import type { ListenerMessage } from "@intentic/sandbox-contract/protocol/doors/listener-protocol";
import type { IssueSummary } from "../wire.ts";
import { type CameIn, cameInAs } from "./came-in.ts";
import { type Intake, ISSUES_PROVIDER } from "./intakes.ts";
import { wakeBrief } from "./payload.ts";
import type { IssuesStore } from "./store.ts";

// WAKING AN AGENT ON AN ISSUE (2026-11-26): through this extension's own listener source, the way any chat extension's
// gateway wakes its automations, so the sandbox's scheduler decides, not this backend. The daemon's listener door runs the
// message through the automation's filters, the owner's guardrail for work a stranger starts (the listener declares
// `strangers: "report"`: run under Comfort, held for approval under Secure), the day's ceiling, held wakes and the fire
// journal. One thread per issue (`thread` is its fingerprint), so a recurrence continues the conversation the issue
// already has for a week, and a message while its turn runs goes into that turn.
//
// The brief rides in `extra`, the board's title is the lead and the headline (`author.name`, `content`), as the daemon
// titled it when the wake was its own. The message names the intake it came through (`automationId`), so it wakes that
// intake's automation alone, never another listening to every site. The conversation it opened, or will run in once a
// person lets a held one, is linked on the row.

export interface WakeDeps {
    readonly desk: Pick<ProblemDesk, `wake`>;
    readonly store: IssuesStore;
}

// Who the message is from, as the listener door counts senders: the site, the sandbox of the account that reported it,
// or an app with no origin. Never the browser: the sender roster records each, and a browser is nobody's to name.
const authorId = (issue: IssueSummary, origin: string | undefined): string => issue.sender?.sandboxId ?? origin ?? `app`;

/** Wakes the intake's agent on an issue: new, grown past its escalation step, or recurring after a fix. */
export const wakeOn = async (deps: WakeDeps, intake: Intake, issue: IssueSummary, why: `new` | `recurring`, origin: string | undefined, network?: string): Promise<void> => {
    // The count is stamped as the wake is decided, not when it opens: a crash loop whose wake waits, on the owner or on
    // the intake's other turns, must not queue another per browser.
    await deps.store.noteWoken(issue.id);
    const brief = wakeBrief(issue, why);
    const message: ListenerMessage & CameIn = {
        provider: ISSUES_PROVIDER,
        type: issue.kind,
        id: randomUUID(),
        // The site, as the intake's channel filter names it; an app has none.
        channelId: origin ?? ``,
        thread: issue.id,
        // The intake it came through hears it, and no other.
        automationId: intake.id,
        author: { id: authorId(issue, origin), name: brief.lead },
        content: issue.title,
        timestamp: new Date().toISOString(),
        parameters: cameInAs(issue, network),
        item: { id: issue.id },
        extra: JSON.parse(brief.payload) as Record<string, unknown>,
    };
    const conversationId = await deps.desk.wake(message);
    if (conversationId !== undefined) {
        await deps.store.noteRun(issue.id, conversationId, Date.now());
    }
};
