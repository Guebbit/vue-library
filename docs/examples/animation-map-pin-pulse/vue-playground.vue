<script setup lang="ts">
import { UiAnimationMapPinPulse, type UiAnimationMapPinPulseProps } from '@guebbit/vue-ui';

defineProps<{ values: UiAnimationMapPinPulseProps }>();
</script>

<template>
    <UiAnimationMapPinPulse v-bind="values" />
</template>
