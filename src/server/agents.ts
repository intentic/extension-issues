import type { AgentSummary } from "@intentic/sandbox-contract/schemas/agents";
import { fixStance } from "@intentic/sandbox-contract/state/fix-stance";
import type { IssueAgent, IssueSummary, ListedIssue } from "../wire.ts";

// WHO IS ON AN ISSUE, read off the sandbox's roster and never kept: the conversation last linked to the row (a wake's or an
// Investigate's) is the record of who was put on it, and how that agent stands now is the roster's to say. Until
// 2026-12-24 the row's own `investigating` was the answer, and nothing took it back when the run failed, so a bug nobody
// was on kept reading as somebody's and a press on it opened the dead run.

export type Roster = () => Promise<readonly AgentSummary[]>;

/** The agent last put on an issue; undefined when there was none, or its conversation is gone. */
export const agentOn = (issue: IssueSummary, roster: readonly AgentSummary[]): IssueAgent | undefined => {
    const conversationId = issue.runs?.at(-1)?.conversationId;
    const agent = conversationId === undefined ? undefined : roster.find((candidate) => candidate.id === conversationId);
    if (agent === undefined) {
        return undefined;
    }
    const { kind, ongoing, label, hint } = fixStance(agent);
    return { conversationId: agent.id, stance: kind, ongoing, label, hint };
};

/** Each `investigating` issue with who is on it; what was dealt with, or came back since, is no longer that agent's. */
export const withAgents = (issues: readonly IssueSummary[], roster: readonly AgentSummary[]): ListedIssue[] =>
    issues.map((issue) => (issue.status === `investigating` ? { ...issue, agent: agentOn(issue, roster) } : issue));
