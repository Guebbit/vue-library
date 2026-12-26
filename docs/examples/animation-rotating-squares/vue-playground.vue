<script setup lang="ts">
import { UiAnimationRotatingSquares, type UiAnimationRotatingSquaresProps } from '@guebbit/vue-ui';

defineProps<{ values: UiAnimationRotatingSquaresProps }>();
</script>

<template>
    <UiAnimationRotatingSquares v-bind="values" />
</template>
