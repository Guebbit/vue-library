<script setup lang="ts">
import { UiCardCalendar } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: selected -->
    <UiCardCalendar date="2030-08-14" locale="en" color="brand" animate="active" active />
    <!-- #endregion active -->
    <!-- #region always -->
    <UiCardCalendar date="2030-08-14" locale="en" color="brand" animate="always" />
    <!-- #endregion always -->
    <!-- #region disabled -->
    <UiCardCalendar date="2030-08-14" locale="en" color="brand" animate="hover" disabled />
    <!-- #endregion disabled -->
</template>
