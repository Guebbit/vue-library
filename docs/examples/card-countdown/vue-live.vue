<script setup lang="ts">
import { UiCardCountdown, UiCardCountdownUnit } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region all: all four units -->
    <UiCardCountdown label="Time to 2100" until="2100-01-01" />
    <!-- #endregion all -->
    <!-- #region calm: without seconds -->
    <UiCardCountdown
        label="Time to 2100, by the minute"
        until="2100-01-01"
        :units="['days', 'hours', 'minutes']"
    />
    <!-- #endregion calm -->
    <!-- #region italian: in Italian -->
    <UiCardCountdown
        label="Mancano al 2100"
        until="2100-01-01"
        locale="it"
        :labels="{ days: 'Giorni', hours: 'Ore', minutes: 'Minuti', seconds: 'Secondi' }"
    />
    <!-- #endregion italian -->
    <!-- #region own-units: a unit of your own -->
    <UiCardCountdown v-slot="{ time }" label="Days to 2100" until="2100-01-01" :units="['days']">
        <UiCardCountdownUnit
            unit="days"
            :value="time?.days"
            :label="time?.days === 1 ? 'Day' : 'Days'"
        />
    </UiCardCountdown>
    <!-- #endregion own-units -->
</template>
