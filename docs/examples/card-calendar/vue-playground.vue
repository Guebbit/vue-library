<script setup lang="ts">
import { UiCardCalendar, type UiCardCalendarProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardCalendarProps }>();
</script>

<template>
    <UiCardCalendar v-bind="values" />
</template>
