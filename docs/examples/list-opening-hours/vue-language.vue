<script setup lang="ts">
import { type OpeningHoursItem, UiListOpeningHours } from '@guebbit/vue-ui';

const week: OpeningHoursItem[] = [
    { day: 1, closed: true },
    { day: 2, hours: '10.00 - 24.00' },
    { day: 3, hours: '12.00 - 20.00' },
    { day: 4, hours: '10.00 - 24.00' },
    { day: 5, hours: '10.00 - 24.00' },
    { day: 6, hours: '10.00 - 12.00' },
    { day: 7, hours: '9.00 - 23.30' }
];
</script>

<template>
    <!-- #region italian -->
    <UiListOpeningHours
        :items="week"
        locale="it"
        closed-label="Chiuso"
        :today="5"
        animate="hover"
    />
    <!-- #endregion italian -->
    <!-- #region short-names -->
    <UiListOpeningHours :items="week" locale="it" closed-label="Chiuso" :today="5" animate="hover">
        <template #day="{ short }">{{ short }}</template>
    </UiListOpeningHours>
    <!-- #endregion short-names -->
</template>
