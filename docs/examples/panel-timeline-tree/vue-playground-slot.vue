<script setup lang="ts">
import {
    UiPanelTimelineTree,
    UiPanelTimelineTreeSlot,
    type UiPanelTimelineTreeSlotProps
} from '@guebbit/vue-ui';

defineProps<{ values: UiPanelTimelineTreeSlotProps }>();
</script>

<template>
    <UiPanelTimelineTree animate="active" color="primary">
        <UiPanelTimelineTreeSlot>
            <template #icon>A</template>
            We have your order.
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot v-bind="values">
            <template #icon>B</template>
            With the courier since this morning.
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot>
            <template #icon>C</template>
            Expected at your door.
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
</template>
