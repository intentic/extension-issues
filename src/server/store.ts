import { lstat, mkdir, readdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { culpritOf, titleOf } from "./fingerprint.ts";
import { type Issue, ISSUE_ID, type IssueReport, IssueSchema, type IssueSender, type IssueStatus, type IssueSummary, type IssuesList } from "../wire.ts";

// THE INBOX: one file per fingerprint under `.intentic/records/issues/`, holding the group (what broke, how often, when,
// the latest sample), not every event. The daemon kept it here until 2026-11-26 (its issues/issues-store.ts) and this
// backend took it over in place, the same directory and the same files, so a sandbox keeps every group it had. Per-file
// rather than one manifest, since concurrent reports would race a manifest's read-modify-write; a group's own fingerprint
// serializes only its own traffic. Nothing but this backend writes an issue, so an unreadable file is a bug or a damaged
// volume: it is listed as invalid, and set aside (`<id>.json.corrupt`, as the daemon did) rather than counted over.

export const ISSUES_DIR = `.intentic/records/issues`;

// Group ceiling: not optional on a public endpoint, where a fresh fingerprint per report can grow it forever.
const MAX_ISSUES = 500;
// Drift allowed past the ceiling before a sweep runs; without it, every insert past it re-scans every file.
const EVICT_SLACK = 50;
const MAX_RUNS = 20;

export interface RecordInput {
    readonly id: string;
    readonly automationId: string;
    readonly report: IssueReport;
    readonly origin?: string | undefined;
    // Another sandbox on the owner's account, from the pass the daemon checked; never from a report's own fields.
    readonly sender?: IssueSender | undefined;
    // Arrivals this one stands for: a sending sandbox folds repeats while it cannot deliver. Absent means one.
    readonly times?: number | undefined;
    readonly now: number;
    // Passed in, not read here, so the store stays a store: what a recurrence is worth is the intake's policy.
    readonly escalateAfter: number;
}

export interface RecordOutcome {
    readonly issue: IssueSummary;
    // First time this exact thing has been seen. The one case that always deserves a look.
    readonly fresh: boolean;
    // Known, but happened escalateAfter more times since it last woke anyone; a tail becoming a spike.
    readonly escalated: boolean;
}

export interface IssuesStore {
    // Most recently seen first: for a group still happening, lastSeen is what "newest" means, not when it started.
    readonly list: () => Promise<IssuesList>;
    readonly read: (id: string) => Promise<IssueSummary | undefined>;
    // Counts one arrival, creating or folding the group; the whole dedup in one call, so nobody does half of it.
    readonly record: (input: RecordInput) => Promise<RecordOutcome>;
    // Triage. Undefined when there is no such issue, so a route can answer 404 rather than inventing one.
    readonly setStatus: (id: string, status: IssueStatus, now: number) => Promise<IssueSummary | undefined>;
    // Links the run, moves to investigating, stamps firedAt (escalation's memory).
    readonly noteRun: (id: string, conversationId: string, now: number) => Promise<void>;
    // Investigate's mark, written BEFORE its agent starts: the row moves to investigating with `conversationId` linked,
    // as noteRun would, in one step with the check that nobody is on it yet. A row already investigating answers the run
    // it has instead, and nothing is written. Undefined when there is no such issue.
    readonly claimRun: (id: string, conversationId: string, now: number) => Promise<RunClaim | undefined>;
    // Takes a claim back when its agent did not start: the run goes, and the row returns to how `before` had it, unless
    // something has linked another run to it since.
    readonly releaseRun: (id: string, conversationId: string, before: ClaimedFrom) => Promise<void>;
    // Stamps firedAt alone, for a wake held for a person: the decision is made, nothing runs yet.
    readonly noteHeld: (id: string) => Promise<void>;
    readonly remove: (id: string) => Promise<boolean>;
}

// What a claim moved the row from, so a start that failed can put it back.
export interface ClaimedFrom {
    readonly status: IssueStatus;
    readonly statusAt?: number | undefined;
    readonly firedAt?: number | undefined;
}

export type RunClaim = { readonly claimed: true; readonly before: ClaimedFrom } | { readonly claimed: false; readonly conversationId: string };

// A file this build cannot read: listed as invalid, never mistaken for an absent group.
export class UnreadableIssueError extends Error {
    constructor(readonly path: string) {
        super(`${path} does not read as an issue`);
        this.name = `UnreadableIssueError`;
    }
}

// What a file holds, read with what a newer build put in it kept, so a write here carries it forward.
type Stored = Issue & Record<string, unknown>;
const StoredSchema = IssueSchema.loose();

const missing = (error: unknown): boolean => error instanceof Error && `code` in error && error.code === `ENOENT`;

// One chain per key, dropped once drained, so concurrent arrivals of one bug are never undercounted.
const keyedLock = () => {
    const chains = new Map<string, Promise<unknown>>();
    return <T>(key: string, work: () => Promise<T>): Promise<T> => {
        const previous = chains.get(key) ?? Promise.resolve();
        const next = previous.then(work, work);
        const settled = next.then(
            () => undefined,
            () => undefined,
        );
        chains.set(key, settled);
        void settled.then(() => {
            if (chains.get(key) === settled) {
                chains.delete(key);
            }
        });
        return next;
    };
};

// A fingerprint nobody has seen before; title and culprit are derived only here, so two arrivals of one crash never end
// up under two names.
const freshIssue = ({ automationId, report, origin, sender, times, now }: RecordInput): Issue => {
    const culprit = culpritOf(report.stack);
    return {
        kind: report.kind,
        title: titleOf(report),
        ...(culprit === undefined ? {} : { culprit }),
        automationId,
        ...(origin === undefined ? {} : { origin }),
        ...(sender === undefined ? {} : { sender }),
        firstSeen: now,
        lastSeen: now,
        count: times ?? 1,
        status: `open`,
        statusAt: now,
        ...(report.release === undefined ? {} : { release: report.release }),
        sample: report,
    };
};

// A resolved issue that recurs reopens with a clean escalation slate (firedAt dropped), waking at once instead of
// waiting to grow again; ignored is left untouched. The sample is replaced with the latest, since that is what a fix
// has to reproduce now.
const folded = (existing: Stored, { report, sender, times, now }: RecordInput): Stored => {
    const returned = existing.status === `resolved`;
    const { firedAt, ...rest } = existing;
    const next: Stored = { ...rest, lastSeen: now, count: existing.count + (times ?? 1), sample: report };
    if (returned) {
        next.status = `open`;
        next.statusAt = now;
    } else if (firedAt !== undefined) {
        next.firedAt = firedAt;
    }
    if (report.release !== undefined) {
        next.release = report.release;
    }
    if (sender !== undefined) {
        next.sender = sender;
    }
    return next;
};

// A run linked to the row: it moves to investigating, and the count it started at is stamped (firedAt), escalation's
// memory, telling "it came back" apart from "already looked at".
const linked = (existing: Stored, conversationId: string, now: number): Stored => ({
    ...existing,
    status: `investigating`,
    statusAt: now,
    firedAt: existing.count,
    runs: [...(existing.runs ?? []), { conversationId, at: now, atCount: existing.count }].slice(-MAX_RUNS),
});

/** The inbox under `dir` (the workspace's `.intentic/records/issues`). */
export const fileIssuesStore = (dir: string): IssuesStore => {
    const pathOf = (id: string): string => join(dir, `${id}.json`);

    const load = async (id: string): Promise<Stored | undefined> => {
        if (!ISSUE_ID.test(id)) {
            return undefined;
        }
        let text: string;
        try {
            text = await readFile(pathOf(id), `utf8`);
        } catch (error) {
            if (missing(error)) {
                return undefined;
            }
            throw error;
        }
        let raw: unknown;
        try {
            raw = JSON.parse(text);
        } catch {
            throw new UnreadableIssueError(pathOf(id));
        }
        const parsed = StoredSchema.safeParse(raw);
        if (!parsed.success) {
            throw new UnreadableIssueError(pathOf(id));
        }
        return parsed.data;
    };

    // Whole or not at all: a temporary file renamed over the old one, so a reader never sees half a write. The id is the
    // filename and never in the body, as the daemon wrote them.
    let written = 0;
    const save = async (id: string, issue: Stored): Promise<IssueSummary> => {
        await mkdir(dir, { recursive: true });
        written += 1;
        const temporary = join(dir, `.${id}.json.${process.pid}.${written}.tmp`);
        await writeFile(temporary, `${JSON.stringify(issue, undefined, 2)}\n`);
        await rename(temporary, pathOf(id));
        return { ...issue, id };
    };

    // Moved where a hand can still recover it, as the daemon's store did.
    const setAside = async (id: string): Promise<void> => {
        const path = pathOf(id);
        const taken = await lstat(`${path}.corrupt`).then(
            () => true,
            () => false,
        );
        await rename(path, taken ? `${path}.corrupt.${Date.now()}` : `${path}.corrupt`);
    };

    // A group this build cannot read is set aside and restarted, or every later report of that fingerprint would fail.
    const readOrSetAside = async (id: string): Promise<Stored | undefined> => {
        try {
            return await load(id);
        } catch (error) {
            if (!(error instanceof UnreadableIssueError)) {
                throw error;
            }
            await setAside(id);
            return undefined;
        }
    };

    const serialize = keyedLock();

    const listAll = async (): Promise<IssuesList> => {
        let names: string[];
        try {
            names = await readdir(dir);
        } catch (error) {
            if (missing(error)) {
                return { issues: [], invalid: [] };
            }
            throw error;
        }
        const issues: IssueSummary[] = [];
        const invalid: string[] = [];
        // `.json` only, so an in-progress `.<id>.json.<pid>.<n>.tmp` write is never read as a malformed entry.
        for (const name of names.filter((candidate) => candidate.endsWith(`.json`) && !candidate.startsWith(`.`))) {
            const id = name.slice(0, -`.json`.length);
            if (!ISSUE_ID.test(id)) {
                invalid.push(name);
                continue;
            }
            try {
                const issue = await load(id);
                // Undefined here is an entry removed between the listing and the read.
                if (issue !== undefined) {
                    issues.push({ ...issue, id });
                }
            } catch (error) {
                if (!(error instanceof UnreadableIssueError)) {
                    throw error;
                }
                invalid.push(name);
            }
        }
        return { issues: issues.toSorted((a, b) => b.lastSeen - a.lastSeen), invalid };
    };

    // Cached file count so the ceiling costs one directory read, not one per insert; relearned after a restart.
    let known: number | undefined;

    // Makes room, worst candidates first: resolved and ignored before the oldest seen. `investigating` is never evicted:
    // deleting a brief out from under a running turn is unexplainable.
    const sweep = async (): Promise<void> => {
        const { issues } = await listAll();
        known = issues.length;
        if (issues.length <= MAX_ISSUES) {
            return;
        }
        const rank = (issue: IssueSummary): number => (issue.status === `resolved` || issue.status === `ignored` ? 0 : 1);
        const victims = issues
            .filter((issue) => issue.status !== `investigating`)
            .toSorted((a, b) => rank(a) - rank(b) || a.lastSeen - b.lastSeen)
            .slice(0, issues.length - MAX_ISSUES);
        for (const victim of victims) {
            await unlink(pathOf(victim.id)).catch((error: unknown) => {
                if (!missing(error)) {
                    throw error;
                }
            });
        }
        known = issues.length - victims.length;
    };

    // One more group exists; amortized so the flood this bounds does not pay a directory read per report.
    const countedOne = async (): Promise<void> => {
        known = known === undefined ? undefined : known + 1;
        if (known === undefined || known > MAX_ISSUES + EVICT_SLACK) {
            await sweep();
        }
    };

    const change = (id: string, edit: (existing: Stored) => Stored): Promise<IssueSummary | undefined> =>
        serialize(id, async () => {
            const existing = await load(id);
            return existing === undefined ? undefined : save(id, edit(existing));
        });

    return {
        list: async () => {
            const listed = await listAll();
            known = listed.issues.length;
            return listed;
        },

        read: async (id) => {
            const issue = await load(id);
            return issue === undefined ? undefined : { ...issue, id };
        },

        record: (input) =>
            serialize(input.id, async () => {
                const existing = await readOrSetAside(input.id);
                if (existing === undefined) {
                    const issue = await save(input.id, freshIssue(input));
                    await countedOne();
                    return { issue, fresh: true, escalated: false };
                }
                const next = folded(existing, input);
                // A resolved issue recurring escalates at once, rather than waiting ten more counts for a fix that
                // did not hold.
                const returned = existing.status === `resolved`;
                return {
                    issue: await save(input.id, next),
                    fresh: false,
                    escalated: returned || next.count - (next.firedAt ?? 0) >= input.escalateAfter,
                };
            }),

        setStatus: (id, status, now) => change(id, (existing) => ({ ...existing, status, statusAt: now })),

        noteRun: async (id, conversationId, now) => {
            await change(id, (existing) => linked(existing, conversationId, now));
        },

        claimRun: (id, conversationId, now) =>
            serialize(id, async (): Promise<RunClaim | undefined> => {
                const existing = await load(id);
                if (existing === undefined) {
                    return undefined;
                }
                const current = existing.runs?.at(-1);
                if (existing.status === `investigating` && current !== undefined) {
                    return { claimed: false, conversationId: current.conversationId };
                }
                await save(id, linked(existing, conversationId, now));
                return { claimed: true, before: { status: existing.status, statusAt: existing.statusAt, firedAt: existing.firedAt } };
            }),

        releaseRun: async (id, conversationId, before) => {
            await change(id, (existing) => {
                const runs = existing.runs ?? [];
                if (!runs.some((run) => run.conversationId === conversationId)) {
                    return existing;
                }
                const { firedAt: _claimed, runs: _runs, ...rest } = existing;
                const kept = runs.filter((run) => run.conversationId !== conversationId);
                // Another run linked since (a wake that opened one) keeps the row investigating, and its stamp.
                const ours = runs.at(-1)?.conversationId === conversationId;
                const { statusAt: _moved, ...unstamped } = rest;
                const firedAt = ours ? before.firedAt : existing.firedAt;
                const statusAt = ours ? before.statusAt : existing.statusAt;
                return {
                    ...unstamped,
                    ...(ours ? { status: before.status } : {}),
                    ...(statusAt === undefined ? {} : { statusAt }),
                    ...(firedAt === undefined ? {} : { firedAt }),
                    ...(kept.length === 0 ? {} : { runs: kept }),
                };
            });
        },

        noteHeld: async (id) => {
            await change(id, (existing) => ({ ...existing, firedAt: existing.count }));
        },

        remove: (id) =>
            serialize(id, async () => {
                if (!ISSUE_ID.test(id)) {
                    return false;
                }
                try {
                    await unlink(pathOf(id));
                } catch (error) {
                    if (missing(error)) {
                        return false;
                    }
                    throw error;
                }
                if (known !== undefined) {
                    known -= 1;
                }
                return true;
            }),
    };
};
