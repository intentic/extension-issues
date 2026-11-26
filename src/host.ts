import { hostSlot } from "@intentic/extension-api";

// This extension's own host handle, one slot per extension, never the shared module's (hostSlot's own
// comment has the why). Bound by activate(api) before anything renders; read through host() everywhere else.
export const { bindHost, host } = hostSlot(`ext-issues`);

// This extension's own backend (src/server), through the host's `api.backend` (extension API 2.x), which the published
// @intentic/extension-api this repository builds against does not type yet.
interface Backend {
    request(path: string, init?: RequestInit): Promise<Response>;
    json<T>(path: string, init?: RequestInit): Promise<T>;
}

// SAFETY: every host this extension activates in (`engines.intentic` ^2.53.0) hands its api a `backend`.
export const backend = (): Backend => (host() as unknown as { readonly backend: Backend }).backend;
