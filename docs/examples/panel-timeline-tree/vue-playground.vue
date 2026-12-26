<script setup lang="ts">
import {
    UiPanelTimelineTree,
    type UiPanelTimelineTreeProps,
    UiPanelTimelineTreeSlot
} from '@guebbit/vue-ui';

defineProps<{ values: UiPanelTimelineTreeProps }>();
</script>

<template>
    <UiPanelTimelineTree v-bind="values">
        <UiPanelTimelineTreeSlot date="2030-04-12T09:12">
            <template #icon>A</template>
            We have your order.
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2030-04-13T08:05" current>
            <template #icon>B</template>
            With the courier.
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2030-04-14">
            <template #icon>C</template>
            Expected at your door.
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
</template>
