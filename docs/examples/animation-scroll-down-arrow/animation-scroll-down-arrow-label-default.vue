<script setup lang="ts">
import { UiAnimationScrollDownArrow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region size -->
    <UiAnimationScrollDownArrow href="#next-section" :vars="{ size: '4em' }"
        >Scroll down</UiAnimationScrollDownArrow
    >
    <!-- #endregion size -->
    <!-- #region long -->
    <UiAnimationScrollDownArrow href="#next-section"
        >Keep reading, the story goes on below</UiAnimationScrollDownArrow
    >
    <!-- #endregion long -->
    <!-- #region no-label -->
    <UiAnimationScrollDownArrow href="#next-section" label="Scroll down" />
    <!-- #endregion no-label -->
</template>
