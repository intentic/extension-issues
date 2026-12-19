import type { IssueSummary } from "./wire";
import { expect, test } from "vitest";
import { findingOf, findingsOf } from "./inboxSource";

// The open bugs as the host Inbox's findings: an open one is the reader's move, one being looked at the agent's, and what
// was dealt with stays on this view only.

const issue = (over: Partial<IssueSummary> = {}): IssueSummary => ({
    id: "4f3a1b2c9d8e7f60",
    kind: "crash",
    title: "TypeError: x is not a function",
    automationId: "bugs",
    origin: "https://app.example.com",
    firstSeen: 1_000,
    lastSeen: 2_000,
    count: 3,
    status: "open",
    sample: { kind: "crash", message: "TypeError: x is not a function" },
    ...over,
});

test("an open crash is the reader's move, a warning, with Investigate on it", () => {
    expect(findingOf(issue())).toMatchObject({ facet: "users", where: "app.example.com", move: "you", owes: "3×", severity: "warning", since: 2_000, fix: { label: "Investigate", loud: false } });
});

test("a fix that did not hold is the loudest row, and a report another sandbox sent is filed under sandboxes", () => {
    const back = findingOf(issue({ runs: [{ conversationId: "c1", at: 5, atCount: 1 }] }));
    expect(back).toMatchObject({ severity: "danger", owes: "came back after a fix, 3×", fix: { loud: true } });
    const sent = findingOf(issue({ kind: "report", sender: { sandboxId: "s1", sandboxName: "api-staging", project: "api" } }));
    expect(sent).toMatchObject({ facet: "sandboxes", where: "api-staging", severity: "info" });
});

test("one being looked at is the agent's, and what was resolved or ignored is left out", () => {
    const list = {
        invalid: [],
        issues: [
            issue({ id: "a" }),
            issue({ id: "b", status: "investigating", runs: [{ conversationId: "c2", at: 5, atCount: 3 }] }),
            issue({ id: "c", status: "resolved" }),
            issue({ id: "d", status: "ignored" }),
        ],
    };
    expect(findingsOf(list).map((finding) => [finding.id, finding.move, finding.agent?.conversationId, finding.fix?.label])).toEqual([
        ["a", "you", undefined, "Investigate"],
        ["b", "agent", "c2", undefined],
    ]);
});
