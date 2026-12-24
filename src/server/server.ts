import { join } from "node:path";
import type { ExtensionServerApi, ServerActivation } from "@intentic/extension-api";
import { INVESTIGATE_JOB } from "../wire.ts";
import { ACCOUNT_REPORT_HANDLER, accountReports } from "./account.ts";
import { intakeRoutes } from "./intake.ts";
import { daemonIntakes } from "./intakes.ts";
import { installsStore } from "./installs.ts";
import { issuesRoutes } from "./routes.ts";
import { fileIssuesStore, ISSUES_DIR } from "./store.ts";
import { wakeOn } from "./wake.ts";

// THE BACKEND (2026-11-26): bug-report intake, grouping, the inbox and escalation, which the daemon ran for this
// extension until then (its issues/ module). It runs only while this extension is on, so a sandbox without it takes no
// report at all, and the daemon keeps nothing of the feature but the doors every extension gets:
// - the public door (`contributes.publicRoutes`): the reporter's script, an intake's settings and the report, behind the
//   daemon's protections (intake.ts);
// - the listener door, which wakes an intake's automation through this extension's `issues` source, held to the owner's
//   floor for a stranger's report (wake.ts);
// - the fires door, through which account routing hands over a report another sandbox of the account sent (account.ts);
// - /x/intentic.issues for the views, Investigate putting an agent on a bug as the person who pressed it (routes.ts), and
//   the roster saying how that agent stands (agents.ts).
// The inbox stays where the daemon kept it, `.intentic/records/issues/`, so a sandbox keeps its groups.

const HEALTH_EVERY_MS = 10 * 60_000;

export const activateServer = (api: ExtensionServerApi): ServerActivation => {
    const now = Date.now;
    const store = fileIssuesStore(join(api.workspaceRoot, ISSUES_DIR));
    const installs = installsStore(api, api.log);
    // No `owed`: a stranger's words are behind every bug here, so nothing starts without a press but the owner's automation.
    const desk = api.problems.source({ job: INVESTIGATE_JOB });
    const roster = async () => (await api.daemon.rpc.agents.list()).agents;
    const intakes = daemonIntakes(api.daemon, now);
    const filing = {
        store,
        log: api.log,
        now,
        wake: (intake: Parameters<typeof wakeOn>[1], issue: Parameters<typeof wakeOn>[2], why: Parameters<typeof wakeOn>[3], origin: string | undefined, network?: string) =>
            wakeOn({ desk, store }, intake, issue, why, origin, network),
    };

    api.publicRoutes.serve(intakeRoutes({ ...filing, intakes, installs, extensionDir: api.extensionDir }));
    api.routes.mount(issuesRoutes({ store, intakes, installs, desk, roster, caller: (request) => api.caller(request), now }));
    const fires = api.automations.onFire(ACCOUNT_REPORT_HANDLER, accountReports({ ...filing, intakes }));

    // The host asks every 30 seconds; reading every group that often is not worth what it says, so the answer is kept
    // for ten minutes.
    let checked: { readonly at: number; readonly invalid: readonly string[] } | undefined;
    const invalidFiles = async (): Promise<readonly string[]> => {
        if (checked === undefined || now() - checked.at > HEALTH_EVERY_MS) {
            checked = { at: now(), invalid: (await store.list()).invalid };
        }
        return checked.invalid;
    };

    return {
        deactivate: async () => {
            fires.dispose();
            desk.dispose();
            await installs.flush();
        },
        // Every file in the inbox must read back as an issue, or a crash silently stops being counted: this backend is
        // the only writer, so one that does not is a bug or a damaged volume, and the count behind it restarts at one.
        health: async () => {
            const invalid = await invalidFiles();
            return invalid.length === 0
                ? { state: `ok` }
                : {
                      state: `degraded`,
                      detail: `${invalid.length} file(s) in the issues inbox will not read back as issues (${invalid.slice(0, 5).join(`, `)}): the crash behind each is no longer being counted`,
                  };
        },
    };
};
