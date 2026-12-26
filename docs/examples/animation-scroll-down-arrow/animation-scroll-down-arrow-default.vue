<script setup lang="ts">
import { UiAnimationScrollDownArrow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiAnimationScrollDownArrow href="#next-section">Scroll down</UiAnimationScrollDownArrow>
    <!-- #endregion default -->
    <!-- #region hover -->
    <UiAnimationScrollDownArrow href="#next-section" animate="hover"
        >Scroll down</UiAnimationScrollDownArrow
    >
    <!-- #endregion hover -->
    <!-- #region active: always -->
    <UiAnimationScrollDownArrow href="#next-section" animate="always"
        >Scroll down</UiAnimationScrollDownArrow
    >
    <!-- #endregion active -->
</template>
