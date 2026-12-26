<script setup lang="ts">
import { UiBlockquote, type UiBlockquoteProps } from '@guebbit/vue-ui';

defineProps<{ values: UiBlockquoteProps }>();
</script>

<template>
    <UiBlockquote v-bind="values">The fog comes on little cat feet.</UiBlockquote>
</template>
