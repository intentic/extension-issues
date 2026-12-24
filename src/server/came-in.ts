import type { IssueSummary } from "../wire.ts";

// WHO A REPORT CAME FROM (2026-12-24), for the sandbox's blocks: an agent that meets spam flags one of these, and the
// sandbox then starts none by itself on what comes in as it. The shapes are the wire's `protocol/doors/input-parameters`
// (extension API 2.96.0), written here because the SDK this repo is built against is older; a sandbox older than them
// drops the fields.

export interface InputParameter {
    readonly name: string;
    readonly value: string;
    readonly what: string;
    readonly shown?: string;
    readonly size: "one" | "shared" | "place";
    readonly trusted?: string;
}

/** What a message or a problem says of whoever brought it, beside what the SDK's own types hold. */
export interface CameIn {
    readonly parameters: InputParameter[];
    readonly item?: { readonly id: string };
}

/** The issue itself, the sandbox of another account that reported it, and the network a browser's report came from, as the
 *  sandbox's own hash of it. */
export const cameInAs = (issue: Pick<IssueSummary, `id` | `title` | `sender`>, network: string | undefined): InputParameter[] => [
    { name: `issues.report`, value: issue.id, what: `Bug report`, shown: issue.title.slice(0, 200), size: `one` },
    ...(issue.sender === undefined
        ? []
        : [
              {
                  name: `issues.sandbox`,
                  value: issue.sender.sandboxId,
                  what: `Reporting sandbox`,
                  shown: issue.sender.sandboxName,
                  size: `one` as const,
                  ...(issue.sender.crossesOrg === undefined ? { trusted: `a sandbox on your own account` } : {}),
              },
          ]),
    ...(network === undefined ? [] : [{ name: `web.network`, value: network, what: `Network`, shown: `network ${network.slice(0, 6)}`, size: `shared` as const }]),
];
