<script setup lang="ts">
import { UiAnimationMapPinPulse } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiAnimationMapPinPulse />
    <!-- #endregion default -->
    <!-- #region bounce -->
    <UiAnimationMapPinPulse entrance="bounce" />
    <!-- #endregion bounce -->
    <!-- #region drop -->
    <UiAnimationMapPinPulse entrance="drop" />
    <!-- #endregion drop -->
    <!-- #region once -->
    <UiAnimationMapPinPulse animate="once" />
    <!-- #endregion once -->
    <!-- #region on-active: active -->
    <UiAnimationMapPinPulse animate="active" />
    <UiAnimationMapPinPulse animate="active" active />
    <!-- #endregion on-active -->
    <!-- #region disabled -->
    <UiAnimationMapPinPulse disabled />
    <!-- #endregion disabled -->
</template>
