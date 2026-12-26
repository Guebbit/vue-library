<script setup lang="ts">
import { UiInputSelectList, type UiInputSelectListProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputSelectListProps }>();
</script>

<template>
    <UiInputSelectList v-bind="values" />
</template>
