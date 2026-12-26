<script setup lang="ts">
import { UiHighlightCornerRibbon, type UiHighlightCornerRibbonProps } from '@guebbit/vue-ui';

defineProps<{ values: UiHighlightCornerRibbonProps }>();
</script>

<template>
    <div style="position: relative; padding: 90px; background: #ddd">
        <UiHighlightCornerRibbon v-bind="values">New</UiHighlightCornerRibbon>
    </div>
</template>
