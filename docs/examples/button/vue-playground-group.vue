<script setup lang="ts">
import { UiButton, UiButtonGroup, type UiButtonGroupProps } from '@guebbit/vue-ui';

defineProps<{ values: UiButtonGroupProps }>();
</script>

<template>
    <UiButtonGroup v-bind="values">
        <UiButton value="left">Left</UiButton>
        <UiButton value="center">Center</UiButton>
        <UiButton value="right">Right</UiButton>
    </UiButtonGroup>
</template>
