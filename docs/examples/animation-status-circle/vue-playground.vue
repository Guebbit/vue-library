<script setup lang="ts">
import { UiAnimationStatusCircle, type UiAnimationStatusCircleProps } from '@guebbit/vue-ui';

defineProps<{ values: UiAnimationStatusCircleProps }>();
</script>

<template>
    <span><UiAnimationStatusCircle v-bind="values" />Online</span>
</template>
