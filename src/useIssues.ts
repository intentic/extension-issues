import type { AgentRunBooking, AgentRunChoice } from "@intentic/extension-ui";
import { runPickOf } from "@intentic/sandbox-contract/schemas/agent";
import type { FixResume } from "@intentic/sandbox-contract/state/fix-attempt-plan";
import { useMutation, useQuery, useQueryClient } from "@tanstack/vue-query";
import { computed } from "vue";
import { host } from "./host";
import { lookedAt, returned, waitsOnYou } from "./issueText";
import { type InvestigateAnswer, type InvestigateRequest, investigationTitle, type IssuesList, type IssueSummary, type ListedIssue } from "./wire";

// Bug inbox (.intentic/records/issues/, one file per fingerprint) read from this extension's own backend (src/server),
// which the daemon served as its /issues routes until 2026-11-26. The backend writes issues as reports arrive; this side
// triages (setStatus/remove, no create) and puts an agent on one. The manifest binds that directory to this query key, so
// a new report updates the count without a poll; how the agent on a bug stands is the roster's, which no file says.

// How soon an agent's change of stance shows.
export const POLL_MS = 60_000;

export const issuesQuery = () => ({
    queryKey: host().sandbox.key(`issues`),
    queryFn: (): Promise<IssuesList> => host().backend.json<IssuesList>(`/issues`),
});

const post = <T>(path: string, body?: unknown): Promise<T> =>
    host().backend.json<T>(path, {
        method: `POST`,
        ...(body === undefined ? {} : { headers: { "content-type": `application/json` }, body: JSON.stringify(body) }),
    });

// What the run button asks: the caret's pick (or the job's own model, for a booked run), its verb, its booking.
export const investigateRequestOf = (
    pick: AgentRunChoice | undefined,
    standing: AgentRunChoice,
    mode: FixResume | undefined,
    booking: AgentRunBooking | undefined,
): InvestigateRequest => {
    const named = pick ?? (booking !== undefined && standing.model !== `` ? standing : undefined);
    return { pick: named === undefined ? undefined : runPickOf(named), mode, sendAt: booking?.sendAt, sendAtReopen: booking?.sendAtReopen };
};

// Puts an agent on `issue` through the agents board's launch card (`api.chat.launchAgent`): the board opens at the press,
// the card hands over to the agent's own or to the one already on the bug, and a refusal is said there, or as a toast
// once the reader has left, so nothing of a press is lost with the view it was made in.
export const investigate = (issue: Pick<IssueSummary, "id" | "title">, request: InvestigateRequest): Promise<InvestigateAnswer> =>
    host().chat.launchAgent({ title: investigationTitle(issue), note: `Reading the report` }, () =>
        post<InvestigateAnswer>(`/issues/${encodeURIComponent(issue.id)}/investigate`, request),
    );

// Owed counts only the rows that wait on the reader (others are handled or decided, so the badge could never return to
// zero). Broken is the louder subset: an unreadable file, or a resolved issue that came back.
export const owedOf = (list: IssuesList | undefined): { owed: number; broken: number } => {
    const waiting = (list?.issues ?? []).filter(waitsOnYou);
    return { owed: waiting.length, broken: waiting.filter(returned).length + (list?.invalid.length ?? 0) };
};

// Order within the list; what waits on the reader ranks first since nothing else asks for anything.
const rank = (issue: ListedIssue): number => (waitsOnYou(issue) ? 0 : lookedAt(issue) ? 1 : issue.status === `resolved` ? 2 : 3);

export function useIssues() {
    const api = host();
    const queryClient = useQueryClient();
    const spec = issuesQuery();
    const { data, error, isPending } = useQuery({
        ...spec,
        enabled: computed(() => api.sandbox.reachable()),
        refetchInterval: POLL_MS,
    });
    const invalidate = (): Promise<void> => queryClient.invalidateQueries({ queryKey: spec.queryKey });

    const setStatus = useMutation({
        mutationFn: ({ id, status }: { id: string; status: `open` | `resolved` | `ignored` }) => post(`/issues/${encodeURIComponent(id)}/status`, { status }),
        onSuccess: invalidate,
    });
    const remove = useMutation({
        mutationFn: (id: string) => host().backend.json(`/issues/${encodeURIComponent(id)}`, { method: `DELETE` }),
        onSuccess: invalidate,
    });

    const start = useMutation({
        mutationFn: ({ issue, request }: { issue: ListedIssue; request: InvestigateRequest }) => investigate(issue, request),
        onSettled: invalidate,
    });

    const issues = computed<ListedIssue[]>(() => (data.value?.issues ?? []).toSorted((a, b) => rank(a) - rank(b) || b.lastSeen - a.lastSeen));

    return {
        issues,
        invalid: computed<string[]>(() => data.value?.invalid ?? []),
        owed: computed<number>(() => owedOf(data.value).owed),
        broken: computed<number>(() => owedOf(data.value).broken),
        error: computed(() => error.value?.message),
        // isPending, not isLoading: true even while `enabled` still gates the fetch on the sandbox handshake, so the view
        // never reads that window as an empty inbox.
        isPending,
        setStatus,
        remove,
        start,
    };
}
