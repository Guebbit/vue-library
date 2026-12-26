<script setup lang="ts">
import { type OpeningHoursItem, UiListOpeningHours } from '@guebbit/vue-ui';

const days: OpeningHoursItem[] = [
    { day: 3, hours: '9.00 - 23.30' },
    { day: 4, hours: '10.00 - 13.00, 15.00 - 24.00' },
    { day: 'Public holidays', hours: '10.00 - 13.00' },
    { day: 7, closed: true }
];
</script>

<template>
    <!-- #region narrow -->
    <UiListOpeningHours
        :items="days"
        :today="3"
        animate="hover"
        style="width: 16em; max-width: 100%"
    />
    <!-- #endregion narrow -->
</template>
