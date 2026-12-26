<script setup lang="ts">
import { UiListOpeningHours, type UiListOpeningHoursProps } from '@guebbit/vue-ui';

defineProps<{ values: UiListOpeningHoursProps }>();
</script>

<template>
    <UiListOpeningHours v-bind="values" />
</template>
