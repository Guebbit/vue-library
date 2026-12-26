<script setup lang="ts">
import { UiAnimationScrollDownArrow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active -->
    <UiAnimationScrollDownArrow href="#next-section" animate="active" active
        >Scroll down</UiAnimationScrollDownArrow
    >
    <UiAnimationScrollDownArrow href="#next-section" animate="active"
        >Scroll down</UiAnimationScrollDownArrow
    >
    <!-- #endregion active -->
    <!-- #region once -->
    <UiAnimationScrollDownArrow href="#next-section" animate="once"
        >Scroll down</UiAnimationScrollDownArrow
    >
    <!-- #endregion once -->
</template>
