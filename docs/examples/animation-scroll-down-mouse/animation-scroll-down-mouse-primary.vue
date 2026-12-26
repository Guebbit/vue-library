<script setup lang="ts">
import { UiAnimationScrollDownMouse } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiAnimationScrollDownMouse color="brand" />
    <UiAnimationScrollDownMouse animate="always" color="brand" />
    <UiAnimationScrollDownMouse href="#default" animate="hover" color="brand" label="Scroll down" />
    <!-- #endregion default -->
    <!-- #region with-chevron -->
    <UiAnimationScrollDownMouse chevron color="brand" />
    <UiAnimationScrollDownMouse chevron animate="always" color="brand" />
    <UiAnimationScrollDownMouse
        href="#default"
        chevron
        animate="hover"
        color="brand"
        label="Scroll down"
    />
    <!-- #endregion with-chevron -->
    <!-- #region custom-dot -->
    <UiAnimationScrollDownMouse glyph="↓" color="brand" />
    <UiAnimationScrollDownMouse glyph="↓" animate="always" color="brand" />
    <UiAnimationScrollDownMouse
        href="#default"
        glyph="↓"
        animate="hover"
        color="brand"
        label="Scroll down"
    />
    <!-- #endregion custom-dot -->
    <!-- #region disabled -->
    <UiAnimationScrollDownMouse animate="always" disabled color="brand" />
    <UiAnimationScrollDownMouse
        href="#default"
        disabled
        animate="hover"
        color="brand"
        label="Scroll down"
    />
    <!-- #endregion disabled -->
</template>
