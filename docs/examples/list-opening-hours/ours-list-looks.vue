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
    <!-- #region horizontal -->
    <UiListOpeningHours :items="days" :today="7" horizontal animate="hover" />
    <!-- #endregion horizontal -->
    <!-- #region shadow -->
    <UiListOpeningHours
        :items="days"
        :today="7"
        elevation="elevated"
        animate="hover"
        :vars="{ margin: '0.5em 0' }"
    />
    <!-- #endregion shadow -->
    <!-- #region spring -->
    <UiListOpeningHours :items="days" :today="7" spring animate="hover" />
    <!-- #endregion spring -->
    <!-- #region always -->
    <UiListOpeningHours :items="days" :today="7" animate="always" />
    <!-- #endregion always -->
</template>
