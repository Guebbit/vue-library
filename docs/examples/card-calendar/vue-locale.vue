<script setup lang="ts">
import { UiCardCalendar } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region en: English, in Tokyo -->
    <UiCardCalendar
        lang="en"
        date="2030-03-09T18:30:00Z"
        locale="en"
        time-zone="Asia/Tokyo"
        show-time
    />
    <!-- #endregion en -->
    <!-- #region it: Italian, in Rome -->
    <UiCardCalendar
        lang="it"
        date="2030-03-09T18:30:00Z"
        locale="it"
        time-zone="Europe/Rome"
        show-time
    />
    <!-- #endregion it -->
    <!-- #region ja: Japanese, the year first -->
    <UiCardCalendar
        lang="ja"
        date="2030-03-09T18:30:00Z"
        locale="ja"
        time-zone="Asia/Tokyo"
        show-time
    >
        <template #head="{ year, month }"
            ><small>{{ year }}年</small> {{ month }}</template
        >
    </UiCardCalendar>
    <!-- #endregion ja -->
</template>
