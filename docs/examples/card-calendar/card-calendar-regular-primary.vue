<script setup lang="ts">
import { UiCardCalendar } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiCardCalendar
        date="2019-05-27T21:05"
        locale="en"
        time-zone="UTC"
        show-time
        color="brand"
        animate="hover"
        style="font-size: 2em"
    />
    <!-- #endregion default -->
    <!-- #region small -->
    <UiCardCalendar
        date="2019-05-27"
        locale="en"
        hide-head
        color="brand"
        animate="hover"
        style="font-size: 2em"
    />
    <!-- #endregion small -->
</template>
