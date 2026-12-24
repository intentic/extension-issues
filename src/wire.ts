import { AgentRunPickSchema } from "@intentic/sandbox-contract/schemas/agent";
import type { FixStanceKind } from "@intentic/sandbox-contract/state/fix-stance";
import { z } from "zod";

// THE INBOX'S OWN SHAPES (2026-11-26). The inbox (.intentic/records/issues/, one file per fingerprint) left the
// sandbox's daemon for this extension's backend, and so did the shapes only it writes and only its views read: a stored
// group, the list the views read, a triage, an install probe. They were @intentic/sandbox-contract's `schemas/issues`
// until then, and the files on disk are the ones the daemon wrote, so `IssueSchema` reads them unchanged. What crosses
// the sandbox's own wire (a report as the SDK sends it, an intake's settings on its automation, a report another
// sandbox of the account files here) is still the contract's, re-declared at the bottom for the backend to parse with,
// since the published contract this extension builds against is older than the hand-off.

// `crash` and `detection` group under one fingerprint with a rising count; `report` never groups, since two people's
// own words are two different things.
export const IssueKindSchema = z.enum([`crash`, `report`, `detection`]);
export type IssueKind = z.infer<typeof IssueKindSchema>;

const IssueBreadcrumbSchema = z.object({
    at: z.number(),
    kind: z.string().max(40),
    message: z.string().max(300),
});

// Unverified by construction: both fields are typed by the reporter.
const IssueReporterSchema = z.object({
    email: z.string().max(320).optional(),
    name: z.string().max(200).optional(),
});

const CONTEXT_KEYS_MAX = 20;
const IssueContextSchema = z
    .record(z.string().max(60), z.string().max(300))
    .refine((context) => Object.keys(context).length <= CONTEXT_KEYS_MAX, { message: `at most ${CONTEXT_KEYS_MAX} context entries` });

// One report as it arrives from a stranger's browser or app; the contract's `IssueReportSchema`, field for field.
export const IssueReportSchema = z.object({
    kind: IssueKindSchema,
    message: z.string().min(1).max(1000),
    stack: z.string().max(20_000).optional(),
    url: z.string().max(2000).optional(),
    release: z.string().max(200).optional(),
    userAgent: z.string().max(400).optional(),
    description: z.string().max(5000).optional(),
    reporter: IssueReporterSchema.optional(),
    breadcrumbs: z.array(IssueBreadcrumbSchema).max(40).optional(),
    context: IssueContextSchema.optional(),
    fingerprint: z.string().max(200).optional(),
});
export type IssueReport = z.infer<typeof IssueReportSchema>;

// What the report door takes: the report and the SDK's own id for the browser, the rate window's key and what a proof of
// work binds. An SDK from before 2026-11-26 also sends `key` and `powNonce` here; the daemon's forward from the old
// /intake/ path takes both off and hands them to the door the way it reads them, so this side never sees them.
export const IssueIngestSchema = z.object({
    report: IssueReportSchema,
    clientId: z.string().min(1).max(200),
});
export type IssueIngest = z.infer<typeof IssueIngestSchema>;

// `investigating` is set only when a turn actually starts (a wake, or Investigate); never settable by a click. It says an
// agent was put on the issue, not that one is on it now: that is the agent's own state (`IssueAgent`).
export const IssueStatusSchema = z.enum([`open`, `investigating`, `resolved`, `ignored`]);
export type IssueStatus = z.infer<typeof IssueStatusSchema>;

const IssueRunSchema = z.object({
    conversationId: z.string(),
    at: z.number(),
    // Lets a post-fix recurrence read as "it came back", not "already looked at".
    atCount: z.number(),
});
export type IssueRun = z.infer<typeof IssueRunSchema>;

// Who reported it, when the reporter was another sandbox on the owner's account: read from the platform-signed pass,
// except `conversationId`, which the sending daemon names for its own conversation.
export const IssueSenderSchema = z.object({
    sandboxId: z.string().max(40),
    sandboxName: z.string().max(120),
    project: z.string().max(200),
    conversationId: z.string().max(120).optional(),
    person: z.string().max(254).optional(),
    crossesOrg: z
        .object({
            from: z.object({ id: z.string().max(64), name: z.string().max(120) }).optional(),
            to: z.object({ id: z.string().max(64), name: z.string().max(120) }).optional(),
        })
        .optional(),
});
export type IssueSender = z.infer<typeof IssueSenderSchema>;

// The filename charset the daemon's directory store kept (`entryId`): an id outside it was never written.
export const ISSUE_ID = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,59}$/;

// One group, as one file holds it; the id is the filename, never in the body.
export const IssueSchema = z.object({
    kind: IssueKindSchema,
    title: z.string().min(1).max(300),
    culprit: z.string().max(300).optional(),
    automationId: z.string().regex(ISSUE_ID),
    origin: z.string().max(400).optional(),
    firstSeen: z.number(),
    lastSeen: z.number(),
    count: z.number(),
    status: IssueStatusSchema.default(`open`),
    statusAt: z.number().optional(),
    release: z.string().max(200).optional(),
    // Latest, not first: a fix must match what it looks like now.
    sample: IssueReportSchema,
    // Escalation's memory: what the count stood at the last time this woke an agent.
    firedAt: z.number().optional(),
    runs: z.array(IssueRunSchema).max(20).optional(),
    sender: IssueSenderSchema.optional(),
});
export type Issue = z.infer<typeof IssueSchema>;
export type IssueSummary = Issue & { readonly id: string };

// The agent last put on an issue, as the sandbox's roster has it now; gone once its conversation is archived.
export interface IssueAgent {
    readonly conversationId: string;
    readonly stance: FixStanceKind;
    // Still in play: working, waiting on a person, or holding a fix to review.
    readonly ongoing: boolean;
    readonly label: string;
    readonly hint: string;
}

// An issue as the list answers it: an `investigating` one with who is on it.
export type ListedIssue = IssueSummary & { readonly agent?: IssueAgent | undefined };

// `invalid`: nothing but this backend (and the daemon before it) writes these files, so one that fails to parse is worth
// surfacing, not skipping.
export interface IssuesList {
    readonly issues: ListedIssue[];
    readonly invalid: string[];
}

// The triage a person may set; `investigating` is not among them.
export const IssueStatusInputSchema = z.object({ status: z.enum([`open`, `resolved`, `ignored`]) });

// Investigate as the run button presses it: a model picked at the caret, the verb over an earlier attempt, and the booking
// of a spent allowance's reopen.
export const InvestigateRequestSchema = z.object({
    pick: AgentRunPickSchema,
    mode: z.enum([`continue`, `start-over`]).optional(),
    sendAt: z.number().int().positive().optional(),
    sendAtReopen: z.boolean().optional(),
});
export type InvestigateRequest = z.infer<typeof InvestigateRequestSchema>;

// What Investigate answers: the conversation of the agent it put on the issue, or of the one already on it.
export interface InvestigateAnswer {
    readonly conversationId: string;
}

// The job an investigation runs as (`contributes.modelRoles`): its place on the model ladder is the owner's.
export const INVESTIGATE_JOB = `issues-investigate`;

// The title an Investigate run wears on the agents board: the backend names the turn with it, and the view's launch
// card stands in under the same words, so the one hands over to the other.
export const investigationTitle = (issue: Pick<IssueSummary, "title">): string => `Investigate: ${issue.title}`.slice(0, 80);

// Which origins loaded an intake's SDK, and which were turned away.
export interface IssueInstall {
    readonly origin: string;
    readonly allowed: boolean;
    readonly lastSeenAt: number;
    readonly loads: number;
}

// An intake's settings, as its automation stores them (the contract's `IssuesConfigSchema`); read leniently, since the
// sandbox validated them when they were saved.
export const IssuesConfigSchema = z
    .object({
        dailyReportMax: z.number().int().positive().optional(),
        escalateAfter: z.number().int().positive().optional(),
        antiBot: z.enum([`pow`]).optional(),
        title: z.string().optional(),
        prompt: z.string().optional(),
        thanks: z.string().optional(),
        askEmail: z.boolean().optional(),
        accent: z.string().optional(),
        captureCrashes: z.boolean().optional(),
    })
    .loose();
export type IssuesConfig = z.infer<typeof IssuesConfigSchema>;

// What the SDK reads back about its intake, every field named so nothing the owner set leaks by accident.
export interface IssuePublicConfig {
    readonly automationId: string;
    readonly title: string;
    readonly prompt: string;
    readonly thanks: string;
    readonly askEmail: boolean;
    readonly accent: string;
    readonly captureCrashes: boolean;
    readonly antiBot: `pow` | `off`;
}

// An admitted account report as the daemon's receiving door hands it over (the contract's `AccountReportFiledSchema`):
// the problem, how many arrivals it stands for, and the sender the platform's pass named.
export const AccountReportFiledSchema = z.object({
    report: IssueReportSchema.extend({ kind: z.enum([`crash`, `detection`]) }),
    times: z.number().int().min(1).max(10_000),
    sender: IssueSenderSchema,
});
export type AccountReportFiled = z.infer<typeof AccountReportFiledSchema>;

// Defaults an intake's settings fall back to, the contract's own.
export const ISSUES_DAILY_MAX_DEFAULT = 2000;
export const ISSUES_ESCALATE_AFTER_DEFAULT = 10;
// The report door's body ceiling, the contract's `ISSUE_PAYLOAD_MAX`.
export const ISSUE_PAYLOAD_MAX = 96_000;
