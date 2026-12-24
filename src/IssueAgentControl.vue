<script setup lang="ts">
import { AgentRunButton, appLink, fixStanceLook, Icon, useAgentRunPick } from "@intentic/extension-ui";
import { computed } from "vue";
import { host } from "./host";
import { lookedAt, returned } from "./issueText";
import { investigateRequestOf } from "./useIssues";
import { INVESTIGATE_JOB, type InvestigateRequest, type ListedIssue } from "./wire";

// Who is on one bug, and the press that puts an agent on it while nobody is: the agent's chip in the sandbox's own words,
// linked to its conversation, and Investigate, which over an attempt that ended offers to carry on or start over.

const { issue, busy, canShip } = defineProps<{ issue: ListedIssue; busy: string | undefined; canShip: boolean }>();
const emit = defineEmits<{ investigate: [issue: ListedIssue, request: InvestigateRequest] }>();

const api = host();
const picker = useAgentRunPick(
    () => api.models,
    INVESTIGATE_JOB,
    () => (issue.agent === undefined ? undefined : { summary: issue.agent.label, continuable: issue.agent.stance === `ended` }),
);

const chip = computed(() => {
    const { agent } = issue;
    if (agent === undefined) {
        return undefined;
    }
    const link = appLink(api.href(api.links.agent(agent.conversationId)), () => api.chat.openAgent(agent.conversationId));
    return { ...fixStanceLook(agent.stance), link, label: agent.label, hint: agent.hint };
});

const press = (): void => {
    const picked = picker.overridden.value ? picker.model.value : undefined;
    emit(`investigate`, issue, investigateRequestOf(picked, api.models.agentRun(INVESTIGATE_JOB), picker.resume.value, picker.booking.value));
    picker.clear();
};
</script>

<template>
    <a v-if="chip" v-bind="chip.link" :title="chip.hint" class="ui-chip shrink-0 font-medium" :class="[chip.ink, chip.chip]">
        <Icon :name="chip.icon" :spin="chip.spin" class="text-2xs" />
        {{ chip.label }}
    </a>
    <AgentRunButton
        v-if="canShip && !lookedAt(issue)"
        label="Investigate"
        :picker="picker"
        :tier="returned(issue) ? `accent` : `quiet`"
        :loading="busy === issue.id"
        :disabled="busy !== undefined"
        @run="press"
    />
</template>
