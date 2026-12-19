import type { Ref } from "vue";
import type { InboxFinding, InboxSource } from "./inboxApi";
import { investigate, investigationFailure } from "./investigations";
import { returned, timesWords } from "./issueText";
import { host } from "./host";
import type { IssuesList, IssueSummary } from "./wire";

/* THE INBOX'S OPEN BUGS: what the owner's users hit (the reporter SDK) and what other sandboxes of the account reported,
   in the host's one row grammar (`api.inbox`, 2.81.0). An open bug is the reader's move; one being looked at is the
   agent's. What was resolved or ignored is dealt with, and stays on this view only. A row opens this view on the bug,
   its evidence open under it; its press is Investigate, whose backend picks the model, so it carries no pick. */

// The bug's site as a host name, or the sandbox that sent it.
const whereOf = (issue: IssueSummary): string | undefined => {
    if (issue.sender !== undefined) {
        return issue.sender.sandboxName;
    }
    if (issue.origin === undefined) {
        return undefined;
    }
    try {
        return new URL(issue.origin).host;
    } catch {
        return issue.origin;
    }
};

export const findingOf = (issue: IssueSummary): InboxFinding => {
    const latest = issue.runs?.at(-1);
    const back = returned(issue);
    return {
        id: issue.id,
        facet: issue.sender === undefined ? `users` : `sandboxes`,
        title: issue.title,
        where: whereOf(issue),
        ref: issue.culprit,
        move: issue.status === `open` ? `you` : `agent`,
        owes: back ? `came back after a fix, ${timesWords(issue.count)}` : timesWords(issue.count),
        // A fix that did not hold is the loudest thing on the board; a crash is trouble; a report or a detection is routine.
        severity: back ? `danger` : issue.kind === `crash` ? `warning` : `info`,
        since: issue.lastSeen,
        agent:
            issue.status === `investigating` && latest !== undefined
                ? { conversationId: latest.conversationId, stance: `working`, label: `Being looked at` }
                : undefined,
        fix: issue.status === `open` ? { label: `Investigate`, loud: back } : undefined,
    };
};

/** Which bugs are the Inbox's: the open ones, and those an agent is looking at. */
export const findingsOf = (list: IssuesList | undefined): InboxFinding[] =>
    (list?.issues ?? []).filter((issue) => issue.status === `open` || issue.status === `investigating`).map(findingOf);

export const issuesSource = (list: Readonly<Ref<IssuesList | undefined>>): InboxSource => ({
    view: `issues`,
    findings: () => findingsOf(list.value),
    open: (id) => host().navigate(`/ext/issues?issue=${encodeURIComponent(id)}`),
    // Investigate holds its own refusal for the view (investigations.ts); the Inbox says it too, on the press.
    fix: async (id) => {
        const issue = list.value?.issues.find((candidate) => candidate.id === id);
        if (issue === undefined) {
            throw new Error(`That issue is no longer in the inbox.`);
        }
        await investigate(issue);
        const failure = investigationFailure(id);
        if (failure !== undefined) {
            throw new Error(failure);
        }
    },
});
