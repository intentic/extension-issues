import type { ExtensionContext, IntenticApi, ViewBadge } from "@intentic/extension-api";
import { sandboxPoll } from "@intentic/extension-api";
import { bindHost, host } from "./host";
import { inboxOf } from "./inboxApi";
import { issuesSource } from "./inboxSource";
import { issuesQuery, owedOf } from "./useIssues";
import type { IssuesList } from "./wire";

// Binds the host handle and registers the Issues rail view, and its open bugs as the host's Inbox findings where the host
// has an Inbox (2.81.0): there the Inbox's tile stands for them and this view opens from their rows; an older host draws
// this view's own tile. Detection is unconditional (the area always exists); the rail seat depends on the badge, which
// shares its HostQuery with the view so first paint matches. Poll is a 10-minute backstop; the
// `.intentic/records/issues/` file binding pushes on every real change.

const { state: list, start: startIssuesAttention } = sandboxPoll<IssuesList | undefined>({
    host,
    everyMs: 10 * 60_000,
    initial: () => undefined,
    read: async (api) => api.sandbox.fetch(issuesQuery()),
});

const badge = (): ViewBadge | undefined => {
    const { owed, broken } = owedOf(list.value);
    return owed === 0
        ? undefined
        : {
              count: owed,
              // Phrased to follow the tile name: "Issues · 3 waiting on you".
              tooltip: `${owed} waiting on you`,
              // `danger` only for something wrong (a fix that didn't hold, or an unreadable file), not a fresh
              // crash report.
              tone: broken > 0 ? `danger` : `info`,
          };
};

export const activate = (api: IntenticApi, context: ExtensionContext): void => {
    bindHost(api);
    context.subscriptions.push(startIssuesAttention());
    context.subscriptions.push(
        api.views.register({
            id: `issues`,
            label: `Issues`,
            surface: `rail`,
            detect: () => [{ key: `issues`, title: `Issues`, icon: `exclamation-triangle` }],
            badge,
            view: async () => (await import(`./IssuesView.vue`)).default,
        }),
    );
    const inbox = inboxOf(api);
    if (inbox !== undefined) {
        context.subscriptions.push(inbox.register(issuesSource(list)));
    }
};
