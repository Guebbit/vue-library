<script setup lang="ts">
import { UiHighlightRollup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region down-to-up: unset -->
    <UiHighlightRollup href="#directions" animate="hover">Down to up</UiHighlightRollup>
    <!-- #endregion down-to-up -->
    <!-- #region right-to-left: right -->
    <UiHighlightRollup href="#directions" from="right" animate="hover"
        >Right to left</UiHighlightRollup
    >
    <!-- #endregion right-to-left -->
    <!-- #region up-to-down: top -->
    <UiHighlightRollup href="#directions" from="top" animate="hover">Up to down</UiHighlightRollup>
    <!-- #endregion up-to-down -->
    <!-- #region left-to-right: left -->
    <UiHighlightRollup href="#directions" from="left" animate="hover"
        >Left to right</UiHighlightRollup
    >
    <!-- #endregion left-to-right -->
    <!-- #region skew-top-left: top-left -->
    <UiHighlightRollup href="#directions" from="top-left" animate="hover"
        >Skew from top left</UiHighlightRollup
    >
    <!-- #endregion skew-top-left -->
    <!-- #region skew-top-right: top-right -->
    <UiHighlightRollup href="#directions" from="top-right" animate="hover"
        >Skew from top right</UiHighlightRollup
    >
    <!-- #endregion skew-top-right -->
    <!-- #region skew-bottom-left: bottom-left -->
    <UiHighlightRollup href="#directions" from="bottom-left" animate="hover"
        >Skew from bottom left</UiHighlightRollup
    >
    <!-- #endregion skew-bottom-left -->
    <!-- #region skew-bottom-right: bottom-right -->
    <UiHighlightRollup href="#directions" from="bottom-right" animate="hover"
        >Skew from bottom right</UiHighlightRollup
    >
    <!-- #endregion skew-bottom-right -->
</template>
