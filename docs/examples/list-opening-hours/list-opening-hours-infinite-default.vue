<script setup lang="ts">
import { type OpeningHoursItem, UiListOpeningHours } from '@guebbit/vue-ui';

const days: OpeningHoursItem[] = [
    { day: 7, hours: '9.00 - 23.30' },
    { day: 1, closed: true },
    { day: 2, hours: '10.00 - 24.00' },
    { day: 3, hours: '12.00 - 20.00' }
];
</script>

<template>
    <!-- #region infinite -->
    <UiListOpeningHours :items="days" :today="7" infinite animate="hover" />
    <!-- #endregion infinite -->
</template>
