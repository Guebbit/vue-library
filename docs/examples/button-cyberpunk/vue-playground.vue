<script setup lang="ts">
import { UiButtonCyberpunk, type UiButtonCyberpunkProps } from '@guebbit/vue-ui';

defineProps<{ values: UiButtonCyberpunkProps }>();
</script>

<template>
    <UiButtonCyberpunk v-bind="values">Enter city</UiButtonCyberpunk>
</template>
