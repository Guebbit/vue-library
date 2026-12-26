<script setup lang="ts">
import { type OpeningHoursItem, UiListOpeningHours } from '@guebbit/vue-ui';

const week: OpeningHoursItem[] = [
    { day: 7, hours: '9.00 - 23.30' },
    { day: 1, closed: true },
    { day: 2, hours: '10.00 - 24.00' },
    { day: 3, hours: '12.00 - 20.00' },
    { day: 4, hours: '10.00 - 24.00' },
    { day: 5, hours: '10.00 - 24.00' },
    { day: 6, hours: '10.00 - 12.00' }
];

const states: OpeningHoursItem[] = [
    { day: 'Engaged on hover', hours: '10.00 - 24.00' },
    { day: 'Active', hours: '10.00 - 24.00', active: true },
    { day: 'Always engaged', hours: '10.00 - 24.00', animate: 'always' },
    { day: 'Today, active', hours: '9.00 - 23.30', today: true, active: true },
    { day: 'Closed, active', closed: true, active: true },
    {
        day: 'Long text: public holidays and the days before them, by appointment only',
        hours: '10.00 - 12.00, 15.00 - 19.30'
    }
];

const disabled: OpeningHoursItem[] = [
    { day: 'Engaged on hover', hours: '10.00 - 24.00' },
    { day: 'Disabled', hours: '10.00 - 12.00', disabled: true },
    { day: 'Closed, disabled', closed: true, disabled: true }
];
</script>

<template>
    <!-- #region default -->
    <UiListOpeningHours :items="week" :today="7" animate="hover" color="brand" />
    <!-- #endregion default -->
    <!-- #region states -->
    <UiListOpeningHours :items="states" :animate="['hover', 'active']" color="brand" />
    <!-- #endregion states -->
    <!-- #region disabled -->
    <UiListOpeningHours :items="disabled" animate="hover" color="brand" />
    <!-- #endregion disabled -->
</template>
