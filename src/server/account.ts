import type { AutomationFire } from "@intentic/extension-api";
import { AccountReportFiledSchema, ISSUES_DAILY_MAX_DEFAULT } from "../wire.ts";
import { dailyLimits, fileArrival, type FilingDeps } from "./intake.ts";
import type { Intakes } from "./intakes.ts";

// A PROBLEM ANOTHER SANDBOX OF THE OWNER'S ACCOUNT REPORTED about a project this one claims (account routing, the daemon's
// account-routing/account.routes.ts). The daemon admits it (a pass the platform signed for this sandbox, the sender's
// minute) and hands it here through the fires door, the handler this manifest declares in `permissions.fires`, which no
// person's, panel's or agent's token reaches: so `sender` is the platform's word, never the reporter's. From here it is
// the intake's own pipeline: grouped by fingerprint (the project part of the key, so one message about two projects stays
// two issues), woken only when new or escalated. No intake running means it is still recorded, under `account`, and wakes
// nobody: a sandbox that claims a project but never set up an intake still collects what its siblings saw. A throw is
// answered to the sending sandbox as "not now", and its outbox tries again.

export const ACCOUNT_REPORT_HANDLER = `account-report`;
// What a report is filed under when this sandbox runs no intake.
export const ACCOUNT_REPORTS_ID = `account`;

export interface AccountDeps extends FilingDeps {
    readonly intakes: Intakes;
}

export const accountReports = (deps: AccountDeps) => {
    const overDaily = dailyLimits(deps.now);
    return async (fire: AutomationFire): Promise<void> => {
        const filed = AccountReportFiledSchema.parse(JSON.parse(fire.payload ?? `null`));
        // The owner's intake to file under: the first one switched on, in the automations' order.
        const intake = (await deps.intakes.all()).find((each) => each.enabled);
        const automationId = intake?.id ?? ACCOUNT_REPORTS_ID;
        if (overDaily(automationId, intake?.config.dailyReportMax ?? ISSUES_DAILY_MAX_DEFAULT)) {
            throw new Error(`this sandbox has reached today's limit for reports`);
        }
        await fileArrival(deps, {
            intake,
            automationId,
            scope: `${automationId}\u0000${filed.sender.project}`,
            report: filed.report,
            sender: filed.sender,
            times: filed.times,
        });
    };
};
