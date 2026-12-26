<script setup lang="ts">
import { UiCardCountdown, type UiCardCountdownProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardCountdownProps }>();
</script>

<template>
    <UiCardCountdown v-bind="values" />
</template>
