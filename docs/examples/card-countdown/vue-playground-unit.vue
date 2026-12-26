<script setup lang="ts">
import { UiCardCountdownUnit, type UiCardCountdownUnitProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardCountdownUnitProps }>();
</script>

<template>
    <UiCardCountdownUnit v-bind="values" />
</template>
