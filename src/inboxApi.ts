import type { Disposable, IntenticApi } from "@intentic/extension-api";

// `api.inbox`: the host's one Inbox of findings, which joins this extension's open bugs with the forges', CI's and
// PostHog's and opens this view from their rows. The host has it since protocol 2.81.0, and an older one has none (so it
// is read as optional, and this extension still draws its own tile there), but the @intentic/extension-api this package
// is pinned to (1.281.0) predates it, so the part read here is typed exactly as the published API declares it, until
// the pin moves.

export type InboxFacet = "users" | "forge" | "ci" | "posthog" | "sandboxes";

export interface InboxAgent {
    readonly conversationId: string;
    readonly stance: "working" | "needs-you" | "ready" | "landed" | "waiting" | "ended";
    readonly label: string;
    readonly hint?: string | undefined;
}

export interface InboxFinding {
    readonly id: string;
    readonly facet: InboxFacet;
    readonly title: string;
    readonly where?: string | undefined;
    readonly ref?: string | undefined;
    readonly move: "you" | "agent" | "others";
    readonly owes?: string | undefined;
    readonly severity: "danger" | "warning" | "info";
    readonly since?: number | undefined;
    readonly agent?: InboxAgent | undefined;
    // No `role`: Investigate's backend picks the model itself, so the host draws a plain button.
    readonly fix?: { readonly label: string; readonly loud?: boolean | undefined } | undefined;
}

export interface InboxSource {
    readonly view: string;
    readonly findings: () => readonly InboxFinding[];
    readonly open: (id: string) => void;
    readonly fix?: ((id: string) => Promise<void>) | undefined;
}

interface InboxApi {
    register(source: InboxSource): Disposable;
}

export const inboxOf = (api: IntenticApi): InboxApi | undefined => (api as IntenticApi & { readonly inbox?: InboxApi }).inbox;
