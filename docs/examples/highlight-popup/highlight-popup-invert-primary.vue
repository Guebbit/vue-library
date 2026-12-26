<script setup lang="ts">
import { UiButton, UiHighlightPopup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region horizontal -->
    <UiHighlightPopup :as="UiButton" motion="horizontal" invert color="brand" animate="hover">
        Horizontal
    </UiHighlightPopup>
    <!-- #endregion horizontal -->
    <!-- #region fill -->
    <UiHighlightPopup :as="UiButton" motion="fill" invert color="brand" animate="hover">
        Fill
    </UiHighlightPopup>
    <!-- #endregion fill -->
    <!-- #region slide -->
    <UiHighlightPopup :as="UiButton" motion="slide" invert color="brand" animate="hover">
        Slide
    </UiHighlightPopup>
    <!-- #endregion slide -->
</template>
