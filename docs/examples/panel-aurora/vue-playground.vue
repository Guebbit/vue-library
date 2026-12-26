<script setup lang="ts">
import { UiButton, UiPanelAurora, type UiPanelAuroraProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelAuroraProps }>();
</script>

<template>
    <UiPanelAurora v-bind="values">
        <template #actions>
            <UiButton href="#start">Start free</UiButton>
        </template>
    </UiPanelAurora>
</template>
