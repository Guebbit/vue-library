<script setup lang="ts">
import { UiProgressionSolarSystem, type UiProgressionSolarSystemProps } from '@guebbit/vue-ui';

defineProps<{ values: UiProgressionSolarSystemProps }>();
</script>

<template>
    <UiProgressionSolarSystem v-bind="values" />
</template>
