<script setup lang="ts">
import { UiInputSelectTags, type UiInputSelectTagsProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputSelectTagsProps }>();
</script>

<template>
    <UiInputSelectTags v-bind="values" />
</template>
