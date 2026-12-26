<script setup lang="ts">
import { UiAnimationScrollDownMouse } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiAnimationScrollDownMouse />
    <UiAnimationScrollDownMouse animate="always" />
    <UiAnimationScrollDownMouse href="#default" animate="hover" label="Scroll down" />
    <!-- #endregion default -->
    <!-- #region with-chevron -->
    <UiAnimationScrollDownMouse chevron />
    <UiAnimationScrollDownMouse chevron animate="always" />
    <UiAnimationScrollDownMouse href="#default" chevron animate="hover" label="Scroll down" />
    <!-- #endregion with-chevron -->
    <!-- #region custom-dot -->
    <UiAnimationScrollDownMouse glyph="↓" />
    <UiAnimationScrollDownMouse glyph="↓" animate="always" />
    <UiAnimationScrollDownMouse href="#default" glyph="↓" animate="hover" label="Scroll down" />
    <!-- #endregion custom-dot -->
    <!-- #region disabled -->
    <UiAnimationScrollDownMouse animate="always" disabled />
    <UiAnimationScrollDownMouse href="#default" disabled animate="hover" label="Scroll down" />
    <!-- #endregion disabled -->
</template>
