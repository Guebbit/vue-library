<script setup lang="ts">
import { UiInputSelectChips, type UiInputSelectChipsProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputSelectChipsProps }>();
</script>

<template>
    <UiInputSelectChips v-bind="values" />
</template>
