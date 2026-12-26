<script setup lang="ts">
import { UiInputChoiceRating, type UiInputChoiceRatingProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputChoiceRatingProps }>();
</script>

<template>
    <UiInputChoiceRating v-bind="values" />
</template>
