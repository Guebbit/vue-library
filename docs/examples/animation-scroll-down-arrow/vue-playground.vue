<script setup lang="ts">
import { UiAnimationScrollDownArrow, type UiAnimationScrollDownArrowProps } from '@guebbit/vue-ui';

defineProps<{ values: UiAnimationScrollDownArrowProps }>();
</script>

<template>
    <UiAnimationScrollDownArrow v-bind="values">Scroll down</UiAnimationScrollDownArrow>
</template>
