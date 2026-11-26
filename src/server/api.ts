import type { ExtensionServerApi } from "@intentic/extension-api";

// What this backend is handed by its host, as far as it uses it.
//
// (2026-11-26) The published @intentic/extension-api this repository builds against carries an older extension API than
// the members below, which arrived in 2.50.0 (fires) and 2.53.0 (public routes, the caller, acting as the caller). The
// extension's `engines.intentic` floor (^2.53.0) guarantees them at runtime, so they are typed here from the SDK's own
// source (`_shared/extension-api/src/server.ts` in intentic/intentic), the members this backend calls and nothing else.
// Drop this block for the SDK's own types once @intentic/extension-api >= 2.53 is published.

interface Disposable {
    dispose(): void;
}

// Who is calling through `/x/<id>`, as the daemon verified them.
export type CallerWho =
    | {
          readonly kind: `person`;
          readonly email: string;
          readonly name?: string | undefined;
          readonly tier: `guest` | `viewer` | `collaborator` | `writer` | `maintainer` | `owner`;
          readonly areas?: readonly string[] | undefined;
      }
    | { readonly kind: `panel` }
    | { readonly kind: `program`; readonly id: string; readonly label: string }
    | { readonly kind: `extension`; readonly id: string }
    | { readonly kind: `local` };

export type Caller = CallerWho & {
    readonly folders?: readonly string[] | undefined;
    readonly reaches: (path: string) => boolean;
    readonly expiresAt: number;
    readonly assertion: string;
};

// What the daemon checked of a call through one of this extension's public routes before handing it over.
export interface PublicRouteVerification {
    readonly route: string;
    readonly automationId?: string | undefined;
    readonly origin?: string | undefined;
    readonly keyed?: boolean | undefined;
    readonly proofOfWork?: { readonly caller: string } | undefined;
    readonly remoteIp?: string | undefined;
    readonly at: number;
}

export type PublicRouteHandler = (request: Request, verified: PublicRouteVerification) => Promise<Response | undefined> | Response | undefined;

// One fire of a handler this extension declares in `permissions.fires`.
export interface AutomationFire {
    readonly id: string;
    readonly automationId: string;
    readonly handler: string;
    readonly firedAt: number;
    readonly coalesced: number;
    readonly payload?: string | undefined;
    readonly observed?: string | undefined;
    readonly prompt: string;
}

export type DaemonDoors = Pick<ExtensionServerApi[`daemon`], `request` | `json`>;

interface Api253 {
    readonly stateDir: string;
    readonly caller: (request: Request) => Caller | undefined;
    readonly publicRoutes: {
        serve(handler: PublicRouteHandler): void;
    };
    readonly automations: {
        onFire(handler: string, listener: (fire: AutomationFire, context: { readonly signal: AbortSignal }) => void | Promise<void>): Disposable;
    };
    readonly daemon: DaemonDoors & {
        asCaller(caller: Caller): DaemonDoors;
    };
}

// How a backend says how it is doing, on its row in the Extensions list.
export interface ExtensionHealth {
    readonly state: `ok` | `starting` | `degraded` | `failed`;
    readonly detail?: string;
}

export interface ServerActivation {
    readonly deactivate?: () => void | Promise<void>;
    readonly health?: () => ExtensionHealth | Promise<ExtensionHealth>;
}
// (end of the block to drop)

export type IssuesServerApi = Pick<ExtensionServerApi, `apiVersion` | `workspaceRoot` | `extensionDir` | `log` | `routes`> & Api253;
