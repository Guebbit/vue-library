<script setup lang="ts">
import { UiCardCalendar } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region small -->
    <UiCardCalendar
        date="2027-08-12T21:30"
        locale="en"
        time-zone="UTC"
        short
        show-time
        muted-time
        animate="hover"
        style="font-size: 0.75em"
    />
    <!-- #endregion small -->
    <!-- #region medium -->
    <UiCardCalendar
        date="2027-08-12T21:30"
        locale="en"
        time-zone="UTC"
        short
        show-time
        muted-time
        animate="hover"
        style="font-size: 1em"
    />
    <!-- #endregion medium -->
    <!-- #region large -->
    <UiCardCalendar
        date="2027-08-12T21:30"
        locale="en"
        time-zone="UTC"
        short
        show-time
        muted-time
        animate="hover"
        style="font-size: 1.35em"
    />
    <!-- #endregion large -->
</template>
