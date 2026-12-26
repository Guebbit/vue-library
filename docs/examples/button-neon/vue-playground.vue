<script setup lang="ts">
import { UiButtonNeon, type UiButtonNeonProps } from '@guebbit/vue-ui';

defineProps<{ values: UiButtonNeonProps }>();
</script>

<template>
    <UiButtonNeon v-bind="values">Open late</UiButtonNeon>
</template>
