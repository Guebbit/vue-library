<script setup lang="ts">
import { UiAnimationStatusCircle } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region rest -->
    <span><UiAnimationStatusCircle />At rest</span>
    <!-- #endregion rest -->
    <!-- #region on-hover: hover -->
    <span><UiAnimationStatusCircle animate="hover" />On hover</span>
    <!-- #endregion on-hover -->
    <!-- #region on-active: active -->
    <span><UiAnimationStatusCircle animate="active" active />While active</span>
    <!-- #endregion on-active -->
    <!-- #region active: always -->
    <span><UiAnimationStatusCircle animate="always" />Always</span>
    <!-- #endregion active -->
    <!-- #region once -->
    <span><UiAnimationStatusCircle animate="once" />Once</span>
    <!-- #endregion once -->
</template>
