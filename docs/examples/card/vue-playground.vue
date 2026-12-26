<script setup lang="ts">
import { UiButton, UiCard, type UiCardProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardProps }>();
</script>

<template>
    <UiCard v-bind="values">
        <p>The wind comes from the north and turns at noon.</p>
        <template #actions>
            <UiButton color="secondary" size="sm">Book</UiButton>
        </template>
    </UiCard>
</template>
