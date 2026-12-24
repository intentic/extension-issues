<script setup lang="ts">
import { tierAtLeast } from "@intentic/sandbox-contract/schemas/shared";
import type { InvestigateRequest, IssueSummary, ListedIssue } from "./wire";
import {
    Button,
    ConfirmDialog,
    DisclosureRow,
    Notice,
    NoticeStack,
    Row,
    RowGroup,
    SkeletonRows,
    SkeletonSnapshot,
    SplitView,
    StatusBadge,
    timeAgo,
    type NoticeModel,
    ui,
    useAsyncAction,
    useLoadingReveal,
    useNow,
    vSkeletonSource,
} from "@intentic/extension-ui";
import { computed, ref, watch } from "vue";
import { host } from "./host";
import IssueAgentControl from "./IssueAgentControl.vue";
import IssueEvidence from "./IssueEvidence.vue";
import { lookedAt, returned, shortId, statusBadge, timesWords, waitsOnYou, whereWords } from "./issueText";
import { useIssues } from "./useIssues";

// Issue reports from your own users, grouped by fingerprint: one row per bug with a count, not one per event. This page
// only triages (investigate/resolve/ignore/reopen/forget); the daemon creates reports. Evidence lives under the row,
// not on another page.

const { issues, invalid, isPending, error: listError, setStatus, remove, start } = useIssues();
const now = useNow();
const { notice: actionError, run } = useAsyncAction();

// Only drawn once the wait has earned it: a warm inbox answers within the reveal delay.
const outline = useLoadingReveal(
    isPending,
    computed(() => `issues`),
);
const listNotice = computed<NoticeModel | undefined>(() =>
    listError.value === undefined ? undefined : { tone: `danger`, title: `Couldn't read your issues.`, detail: listError.value },
);
// Starting a turn is the ship tier, the same floor as the routes; below it the page is read-only.
const canShip = computed(() => tierAtLeast(host().sandbox.role(), `maintainer`));

const openIssues = computed(() => issues.value.filter(waitsOnYou));
const working = computed(() => issues.value.filter(lookedAt));
const settled = computed(() => issues.value.filter((issue) => issue.status === `resolved` || issue.status === `ignored`));
const isEmpty = computed(() => issues.value.length === 0 && invalid.value.length === 0);

// The bug an Investigate from here is under way on, until its agent has started: one press at a time. A refusal is said by
// the launch card the press opened (useIssues.ts), not here.
const starting = computed(() => (start.isPending.value ? start.variables.value?.issue.id : undefined));
const investigate = (issue: ListedIssue, request: InvestigateRequest): void => start.mutate({ issue, request });

// One row open at a time, kept as an accordion rather than a list of expanded stacks. The Inbox's row opens its bug here
// (`?issue=`), so a link lands on the row with its evidence.
const opened = ref<string | undefined>(host().route.query()[`issue`]);
watch(
    () => host().route.query()[`issue`],
    (linked) => {
        if (linked !== undefined) {
            opened.value = linked;
        }
    },
);
const toggle = (id: string, open: boolean): void => {
    opened.value = open ? id : undefined;
};

const discarding = ref<IssueSummary | undefined>(undefined);

// One mutation per gesture, with the failure message supplied here rather than at the throw site: only the caller knows
// what the owner was trying to do.
const act = (work: () => Promise<unknown>, wrote: string): void =>
    void run(async () => {
        await work();
    }, wrote);

const forget = (issue: IssueSummary): void => {
    discarding.value = undefined;
    act(() => remove.mutateAsync(issue.id), `Could not forget that issue.`);
};
</script>

<template>
    <!-- `scroll="page"`: a feed, so the page scrolls it; this screen has no rail of its own. -->
    <SplitView title="Issues" scroll="page">
        <!-- Above the split, not inside it: a failed read isn't about any one row. -->
        <template #strips>
            <NoticeStack :of="[actionError, listNotice]" />
            <!-- Only the daemon writes these files; one that fails to parse is a real fault, not a typo. -->
            <Notice v-if="invalid.length > 0" tone="warning">
                {{ invalid.length }} issue file{{ invalid.length === 1 ? "" : "s" }} couldn't be read:
                <span class="font-mono">{{ invalid.join(", ") }}</span>
            </Notice>
        </template>

        <template #detail>
            <!-- Skeleton rows tell loading from an empty inbox: the inbox (or its empty note) as it last looked here, hand-drawn
                 rows until it has been seen once. Before the wait has earned an outline nothing is drawn, not the empty note,
                 which would claim nothing was reported. -->
            <template v-if="isPending">
                <SkeletonSnapshot v-if="outline" of="issues.list" label="Reading your issues…">
                    <RowGroup role="status" aria-busy="true">
                        <template #label><span class="skeleton block h-2.5 w-24" aria-hidden="true" /></template>
                        <span class="sr-only">Reading your issues…</span>
                        <SkeletonRows :rows="3" description control />
                    </RowGroup>
                </SkeletonSnapshot>
            </template>

            <p v-else-if="isEmpty" v-skeleton-source="`issues.list`" :class="ui.emptyState(`py-8`)">
                Nothing reported yet. Crashes and problem reports from the sites and apps you embedded the reporter on land here, grouped by what
                went wrong.
            </p>

            <!-- One element for every group, so the imprint is the whole inbox as it last stood, in its real groups and rows. -->
            <div v-else v-skeleton-source="`issues.list`" class="flex flex-col gap-4">
                <RowGroup v-if="openIssues.length > 0" label="Waiting on you">
                    <DisclosureRow
                        v-for="issue in openIssues"
                        :key="issue.id"
                        :title="issue.title"
                        :description="whereWords(issue)"
                        :tone="returned(issue) ? `warning` : undefined"
                        :open="opened === issue.id"
                        @update:open="(open: boolean) => toggle(issue.id, open)"
                    >
                        <template #control>
                            <span class="text-sm text-muted tabular-nums"
                                >{{ timesWords(issue.count) }} · {{ timeAgo(issue.lastSeen, { now }) }}</span
                            >
                            <!-- The one fact a status cannot carry: this was fixed and it is back. -->
                            <StatusBadge v-if="returned(issue)" variant="warning" label="came back" size="sm" />
                            <IssueAgentControl :issue="issue" :busy="starting" :can-ship="canShip" @investigate="investigate" />
                            <template v-if="canShip">
                                <Button
                                    label="Resolve"
                                    size="small"
                                    severity="secondary"
                                    :disabled="setStatus.isPending.value"
                                    @click="
                                        act(() => setStatus.mutateAsync({ id: issue.id, status: `resolved` }), `Could not resolve that issue.`)
                                    "
                                />
                                <Button
                                    label="Ignore"
                                    size="small"
                                    severity="secondary"
                                    text
                                    :disabled="setStatus.isPending.value"
                                    @click="act(() => setStatus.mutateAsync({ id: issue.id, status: `ignored` }), `Could not ignore that issue.`)"
                                />
                            </template>
                        </template>
                        <template #below><IssueEvidence :issue="issue" /></template>
                    </DisclosureRow>
                </RowGroup>

                <RowGroup v-if="working.length > 0" label="Being looked at">
                    <DisclosureRow
                        v-for="issue in working"
                        :key="issue.id"
                        :title="issue.title"
                        :description="whereWords(issue)"
                        :open="opened === issue.id"
                        @update:open="(open: boolean) => toggle(issue.id, open)"
                    >
                        <template #control>
                            <span class="text-sm text-muted tabular-nums">{{ timesWords(issue.count) }}</span>
                            <IssueAgentControl :issue="issue" :busy="starting" :can-ship="canShip" @investigate="investigate" />
                            <Button
                                v-if="canShip"
                                label="Resolve"
                                size="small"
                                severity="secondary"
                                :disabled="setStatus.isPending.value"
                                @click="act(() => setStatus.mutateAsync({ id: issue.id, status: `resolved` }), `Could not resolve that issue.`)"
                            />
                        </template>
                        <template #below><IssueEvidence :issue="issue" /></template>
                    </DisclosureRow>
                </RowGroup>

                <!-- Kept, not hidden: past fixes give context, and this is the row the daemon reopens on recurrence. -->
                <RowGroup v-if="settled.length > 0" label="Dealt with">
                    <Row v-for="issue in settled" :key="issue.id" :title="issue.title" :description="whereWords(issue)">
                        <template #control>
                            <span class="text-sm text-muted tabular-nums">{{ shortId(issue.id) }}</span>
                            <StatusBadge
                                v-if="statusBadge(issue.status)"
                                :variant="statusBadge(issue.status)!.tone"
                                :label="statusBadge(issue.status)!.label"
                                size="sm"
                            />
                            <template v-if="canShip">
                                <Button
                                    label="Reopen"
                                    size="small"
                                    severity="secondary"
                                    text
                                    :disabled="setStatus.isPending.value"
                                    @click="act(() => setStatus.mutateAsync({ id: issue.id, status: `open` }), `Could not reopen that issue.`)"
                                />
                                <Button label="Forget" size="small" severity="danger" text @click="discarding = issue" />
                            </template>
                        </template>
                    </Row>
                </RowGroup>
            </div>

            <!-- Confirmed because forgetting drops its history; it returns as a new issue if it happens again. -->
            <ConfirmDialog
                :open="discarding !== undefined"
                header="Forget this issue?"
                confirm-label="Forget"
                confirm-icon="trash"
                :loading="remove.isPending.value"
                @cancel="discarding = undefined"
                @confirm="discarding && forget(discarding)"
            >
                <p v-if="discarding" class="text-sm text-muted">
                    “{{ discarding.title }}” and everything recorded about it — how often it happened and what has been tried — are dropped. If it
                    happens again it comes back as a new issue.
                </p>
            </ConfirmDialog>
        </template>
    </SplitView>
</template>
