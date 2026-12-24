import type { IssueStatus, IssueSummary, ListedIssue } from "./wire";

// Wording and arithmetic the inbox reads by, kept out of the view so it's testable without mounting anything.

export type Tone = `success` | `danger` | `warning` | `info` | `neutral` | `primary`;

// Badge only non-open issues that need attention.
export const statusBadge = (status: IssueStatus): { label: string; tone: Tone } | undefined => {
    switch (status) {
        case `investigating`:
            return { label: `being looked at`, tone: `primary` };
        case `resolved`:
            return { label: `resolved`, tone: `success` };
        case `ignored`:
            return { label: `ignored`, tone: `neutral` };
        case `open`:
            return undefined;
    }
};

// True when an `open` row already has a run: the daemon reopens a resolved group on recurrence, so this marks a fix
// that didn't hold.
export const returned = (issue: IssueSummary): boolean => issue.status === `open` && (issue.runs?.length ?? 0) > 0;

// Count phrased the way someone would say it aloud; kept as a plain number above 1 so the thousands separator stays
// scannable.
export const timesWords = (count: number): string => (count === 1 ? `once` : `${count.toLocaleString()}×`);

// The line under the title: culprit, then build, then site, answering "is this mine or a library's" first. Missing
// fields are omitted, not shown as placeholders.
export const whereWords = (issue: IssueSummary): string =>
    [issue.culprit, issue.release === undefined ? undefined : `build ${issue.release}`, issue.origin]
        .filter((part) => part !== undefined)
        .join(` · `);

// Whether an agent is on the issue now. One put on it that ended, or whose fix landed, is not: the bug waits on the reader
// again, to put it back on or to resolve.
export const lookedAt = (issue: ListedIssue): boolean => issue.status === `investigating` && issue.agent?.ongoing === true;

// Whether the issue waits on the reader: one nobody was put on, or one whose agent is done with it.
export const waitsOnYou = (issue: ListedIssue): boolean => issue.status === `open` || (issue.status === `investigating` && !lookedAt(issue));

// Short reference a person can quote back ("filed as 4f3a1b2c"); half the digest, plenty to find it again.
export const shortId = (id: string): string => id.slice(0, 8);
