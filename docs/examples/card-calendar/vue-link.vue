<script setup lang="ts">
import { UiCardCalendar } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region link -->
    <UiCardCalendar
        href="#leaf"
        date="2030-08-14"
        locale="en"
        color="brand"
        animate="hover"
        style="display: block; text-decoration: none"
    />
    <!-- #endregion link -->
    <!-- #region route -->
    <UiCardCalendar
        to="/calendar/2030-08"
        date="2030-08-15"
        locale="en"
        color="brand"
        animate="hover"
        style="display: block; text-decoration: none"
    />
    <!-- #endregion route -->
    <!-- #region current: the open page -->
    <UiCardCalendar
        href="#here"
        current
        date="2030-08-16"
        locale="en"
        color="brand"
        animate="active"
        style="display: block; text-decoration: none"
    />
    <!-- #endregion current -->
    <!-- #region disabled -->
    <UiCardCalendar
        href="#leaf"
        disabled
        date="2030-08-17"
        locale="en"
        color="brand"
        animate="hover"
        style="display: block; text-decoration: none"
    />
    <!-- #endregion disabled -->
</template>
