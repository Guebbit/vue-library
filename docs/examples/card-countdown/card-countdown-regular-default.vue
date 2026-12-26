<script setup lang="ts">
import { UiCardCountdown, UiCardCountdownUnit } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiCardCountdownUnit unit="hours" :value="10" animate="hover" />
    <!-- #endregion default -->
    <!-- #region outlined -->
    <UiCardCountdownUnit unit="hours" :value="10" variant="outlined" animate="hover" />
    <!-- #endregion outlined -->
    <!-- #region units -->
    <UiCardCountdownUnit unit="days" :value="2" animate="hover" />
    <UiCardCountdownUnit unit="hours" :value="10" animate="hover" />
    <UiCardCountdownUnit unit="minutes" :value="45" animate="hover" />
    <UiCardCountdownUnit unit="seconds" :value="7" animate="hover" />
    <!-- #endregion units -->
    <!-- #region group -->
    <UiCardCountdown label="Launch in">
        <UiCardCountdownUnit unit="days" :value="2" animate="hover" />
        <UiCardCountdownUnit unit="hours" :value="10" animate="hover" />
        <UiCardCountdownUnit unit="minutes" :value="45" animate="hover" />
        <UiCardCountdownUnit unit="seconds" :value="7" animate="hover" />
    </UiCardCountdown>
    <!-- #endregion group -->
</template>
