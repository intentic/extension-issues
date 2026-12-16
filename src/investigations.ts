import { sandboxRef, sandboxScopeGuard } from "@intentic/extension-api";
import { backend, host } from "./host";
import { launchAgent } from "./launchAgent";
import { type InvestigateAnswer, investigationTitle, type IssueSummary } from "./wire";

// Investigate, held by the module rather than the view that pressed it. Putting an agent on a bug is a POST the backend
// answers once the turn has started, and the reader may leave the inbox before then. When the press lived in the view
// (a useMutation), its busy state and its refusal went with it: on the way back the button was armed again and the row
// still read `open`, so a second press started a second investigator, and a refusal was said to a view that was gone.
// Here, per sandbox and for whichever view is mounted, a row stays busy while its press is in flight, a second press on
// it runs nothing, and a refusal stays at the row until it is dismissed or pressed again. Another window holds its own
// copy of this module; the backend is what keeps the two from starting two agents (routes.ts: one press at a time per
// issue, and a row already being looked at answers its run).

const pressing = sandboxRef<readonly string[]>(() => []);
const failures = sandboxRef<Readonly<Record<string, string>>>(() => ({}));

// Whether this window has an Investigate in flight on `id`. Reactive.
export const isInvestigating = (id: string): boolean => pressing.value.includes(id);

// Why the last Investigate on `id` was refused, until it is dismissed or pressed again. Reactive.
export const investigationFailure = (id: string): string | undefined => failures.value[id];

export const dismissInvestigationFailure = (id: string): void => {
    const { [id]: _dismissed, ...rest } = failures.value;
    failures.value = rest;
};

const messageOf = (cause: unknown): string => (cause instanceof Error && cause.message !== `` ? cause.message : `The sandbox did not start the turn.`);

// Puts an agent on `issue` through the agents board's launch card, which opens at once and hands over to the agent's own
// card, or to the one already on the issue when the backend answers `already`. Answers false, running nothing, while
// this window already has a press in flight on it; true once the press is over, however it went.
export const investigate = async (issue: Pick<IssueSummary, "id" | "title">): Promise<boolean> => {
    if (isInvestigating(issue.id)) {
        return false;
    }
    const sameSandbox = sandboxScopeGuard();
    pressing.value = [...pressing.value, issue.id];
    dismissInvestigationFailure(issue.id);
    try {
        await launchAgent(host(), { title: investigationTitle(issue), note: `Reading the report` }, () =>
            backend().json<InvestigateAnswer>(`/issues/${encodeURIComponent(issue.id)}/investigate`, { method: `POST` }),
        );
    } catch (cause) {
        if (sameSandbox()) {
            failures.value = { ...failures.value, [issue.id]: messageOf(cause) };
        }
    } finally {
        if (sameSandbox()) {
            pressing.value = pressing.value.filter((id) => id !== issue.id);
        }
    }
    return true;
};
