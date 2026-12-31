import type { InboxFinding, InboxSource } from "@intentic/extension-api";
import type { Ref } from "vue";
import { host } from "./host";
import { lookedAt, returned, timesWords, waitsOnYou } from "./issueText";
import { investigate, investigateRequestOf } from "./useIssues";
import { INVESTIGATE_JOB, type IssuesList, type IssueSummary, type ListedIssue } from "./wire";

/* THE INBOX'S OPEN BUGS: what the owner's users hit (the reporter SDK) and what other sandboxes of the account reported,
   in the host's one row grammar (`api.inbox`, 2.81.0). A bug nobody is on is the reader's move, whether no agent was put
   on it yet or the last one is done; one being looked at is the agent's. What was resolved or ignored is dealt with, and
   stays on this view only. A row opens this view on the bug, its evidence open under it; its press is Investigate. */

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

export const findingOf = (issue: ListedIssue): InboxFinding => {
    const { agent } = issue;
    const back = returned(issue);
    return {
        id: issue.id,
        facet: issue.sender === undefined ? `users` : `sandboxes`,
        title: issue.title,
        where: whereOf(issue),
        ref: issue.culprit,
        move: lookedAt(issue) ? `agent` : `you`,
        owes: back ? `came back after a fix, ${timesWords(issue.count)}` : timesWords(issue.count),
        // A fix that did not hold is the loudest thing on the board; a crash is trouble, and so is what a person wrote, who
        // waits for an answer (2026-12-31). A detection, or another sandbox's report, is routine: the host files it with what
        // can wait and counts it nowhere.
        severity: back ? `danger` : issue.kind === `crash` || (issue.kind === `report` && issue.sender === undefined) ? `warning` : `info`,
        since: issue.lastSeen,
        agent: agent === undefined ? undefined : { conversationId: agent.conversationId, stance: agent.stance, label: agent.label, hint: agent.hint },
        fix: lookedAt(issue)
            ? undefined
            : {
                  label: `Investigate`,
                  role: INVESTIGATE_JOB,
                  attempt: agent === undefined ? undefined : { summary: agent.label, continuable: agent.stance === `ended` },
                  loud: back,
              },
    };
};

/** Which bugs are the Inbox's: those waiting on the reader, and those an agent is looking at. */
export const findingsOf = (list: IssuesList | undefined): InboxFinding[] =>
    (list?.issues ?? []).filter((issue) => waitsOnYou(issue) || lookedAt(issue)).map(findingOf);

export const issuesSource = (list: Readonly<Ref<IssuesList | undefined>>, refresh: () => void): InboxSource => ({
    view: `issues`,
    findings: () => findingsOf(list.value),
    open: (id) => host().navigate(`/ext/issues?issue=${encodeURIComponent(id)}`),
    fix: async (id, press) => {
        const issue = list.value?.issues.find((candidate) => candidate.id === id);
        if (issue === undefined) {
            throw new Error(`That issue is no longer in the inbox.`);
        }
        try {
            await investigate(issue, investigateRequestOf(press.pick, host().models.agentRun(INVESTIGATE_JOB), press.resume, press.booking));
        } finally {
            refresh();
        }
    },
});
