<script setup lang="ts">
import { UiButtonNeon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonNeon color="brand" animate="hover"> Lorem Ipsum </UiButtonNeon>
    <!-- #endregion default -->
    <!-- #region engaged -->
    <UiButtonNeon color="brand" animate="always"> Engaged </UiButtonNeon>
    <!-- #endregion engaged -->
    <!-- #region disabled -->
    <UiButtonNeon color="brand" animate="hover" disabled> Disabled </UiButtonNeon>
    <!-- #endregion disabled -->
    <!-- #region link -->
    <UiButtonNeon href="#" color="brand" animate="hover"> Link </UiButtonNeon>
    <!-- #endregion link -->
</template>
