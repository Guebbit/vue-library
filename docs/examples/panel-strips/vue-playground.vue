<script setup lang="ts">
import { UiPanelStrips, type UiPanelStripsProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelStripsProps }>();
</script>

<template>
    <UiPanelStrips v-bind="values" />
</template>
