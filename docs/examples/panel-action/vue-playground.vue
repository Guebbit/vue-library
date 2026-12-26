<script setup lang="ts">
import { UiButton, UiPanelAction, type UiPanelActionProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelActionProps }>();
</script>

<template>
    <UiPanelAction v-bind="values" style="min-height: 320px">
        <template #actions>
            <UiButton animate="hover">Reserve</UiButton>
            <UiButton variant="transparent">The route</UiButton>
        </template>
    </UiPanelAction>
</template>
