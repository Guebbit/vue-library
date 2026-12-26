<script setup lang="ts">
import { UiAnimationScrollDownMouse, type UiAnimationScrollDownMouseProps } from '@guebbit/vue-ui';

defineProps<{ values: UiAnimationScrollDownMouseProps }>();
</script>

<template>
    <UiAnimationScrollDownMouse v-bind="values" />
</template>
