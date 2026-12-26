<script setup lang="ts">
import { UiButton, UiHighlightPopup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region horizontal -->
    <UiHighlightPopup :as="UiButton" motion="horizontal" invert animate="hover">
        Horizontal
    </UiHighlightPopup>
    <!-- #endregion horizontal -->
    <!-- #region fill -->
    <UiHighlightPopup :as="UiButton" motion="fill" invert animate="hover"> Fill </UiHighlightPopup>
    <!-- #endregion fill -->
    <!-- #region slide -->
    <UiHighlightPopup :as="UiButton" motion="slide" invert animate="hover">
        Slide
    </UiHighlightPopup>
    <!-- #endregion slide -->
</template>
