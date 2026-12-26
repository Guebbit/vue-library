<script setup lang="ts">
import { UiPanel, type UiPanelProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelProps }>();
</script>

<template>
    <UiPanel v-bind="values" style="min-height: 320px">
        <div>A picture, a scrim, and the text on top.</div>
    </UiPanel>
</template>
