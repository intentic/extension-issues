import type { ExtensionServerApi } from "@intentic/extension-api";
import { z } from "zod";
import { type IssuesConfig, IssuesConfigSchema } from "../wire.ts";

// THE INTAKES: the automations listening on this extension's `issues` source, each one door on a site or an app. Their
// settings live on the automation itself (its `issues` field, and the trigger's `allowedOrigins`), which the owner edits
// in the Automations view and the sandbox validates on save; this backend only reads them, through the daemon's
// GET /automations (`permissions.daemon`). Read a few seconds stale at most: a burst of crashes is one read, and a
// switched-off intake is refused by the door itself before anything here runs.

// The listener provider this extension declares, which an intake's automation names.
export const ISSUES_PROVIDER = `issues`;

const AutomationsSchema = z.object({
    automations: z.array(
        z
            .object({
                id: z.string(),
                enabled: z.boolean(),
                prompt: z.string().optional(),
                trigger: z
                    .object({
                        kind: z.string(),
                        provider: z.string().optional(),
                        allowedOrigins: z.array(z.string()).optional(),
                        channelId: z.string().optional(),
                        eventType: z.string().optional(),
                    })
                    .loose(),
                issues: IssuesConfigSchema.optional(),
            })
            .loose(),
    ),
});

export interface Intake {
    readonly id: string;
    readonly enabled: boolean;
    // The automation's own words, which an Investigate turn opens with.
    readonly prompt: string;
    readonly allowedOrigins: readonly string[];
    // The trigger's filters: which kind of report wakes it (absent, every kind), and which site (absent, every site).
    readonly eventType?: string | undefined;
    readonly channelId?: string | undefined;
    readonly config: IssuesConfig;
}

export interface Intakes {
    readonly get: (id: string) => Promise<Intake | undefined>;
    // In the automations' own order.
    readonly all: () => Promise<readonly Intake[]>;
}

const FRESH_MS = 5_000;

/** The intakes as the daemon lists them, re-read once they are a few seconds old. */
export const daemonIntakes = (daemon: Pick<ExtensionServerApi[`daemon`], `json`>, now: () => number = Date.now): Intakes => {
    let cached: { readonly at: number; readonly intakes: Promise<readonly Intake[]> } | undefined;
    const read = async (): Promise<readonly Intake[]> =>
        AutomationsSchema.parse(await daemon.json(`/automations`)).automations.flatMap((automation) =>
            automation.trigger.kind === `listener` && automation.trigger.provider === ISSUES_PROVIDER
                ? [
                      {
                          id: automation.id,
                          enabled: automation.enabled,
                          prompt: automation.prompt ?? ``,
                          allowedOrigins: automation.trigger.allowedOrigins ?? [],
                          eventType: automation.trigger.eventType,
                          channelId: automation.trigger.channelId,
                          config: automation.issues ?? {},
                      },
                  ]
                : [],
        );
    const all = (): Promise<readonly Intake[]> => {
        if (cached === undefined || now() - cached.at > FRESH_MS) {
            const intakes = read();
            cached = { at: now(), intakes };
            // A failed read is not kept: the next asks again.
            intakes.catch(() => {
                if (cached?.intakes === intakes) {
                    cached = undefined;
                }
            });
        }
        return cached.intakes;
    };
    return {
        all,
        get: async (id) => (await all()).find((intake) => intake.id === id),
    };
};

// Whether the intake wants to be woken for this report: its event type narrows to a kind, its channel to a site, absent
// meaning all. A keyless client has no origin, so an intake narrowed to one site never wakes for it: an app is not a site.
export const wakeWanted = (intake: Intake, kind: string, origin: string | undefined): boolean =>
    intake.enabled && (intake.eventType === undefined || intake.eventType === kind) && (intake.channelId === undefined || intake.channelId === origin);
