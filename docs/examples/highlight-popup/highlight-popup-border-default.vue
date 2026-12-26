<script setup lang="ts">
import { UiHighlightPopup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region horizontal -->
    <UiHighlightPopup as="button" motion="horizontal" outlined animate="hover">
        Horizontal
    </UiHighlightPopup>
    <!-- #endregion horizontal -->
    <!-- #region vertical -->
    <UiHighlightPopup as="button" motion="vertical" outlined animate="hover">
        Vertical
    </UiHighlightPopup>
    <!-- #endregion vertical -->
    <!-- #region explosion -->
    <UiHighlightPopup as="button" motion="explosion" outlined animate="hover">
        Explosion
    </UiHighlightPopup>
    <!-- #endregion explosion -->
    <!-- #region fill -->
    <UiHighlightPopup as="button" motion="fill" outlined animate="hover"> Fill </UiHighlightPopup>
    <!-- #endregion fill -->
    <!-- #region drop -->
    <UiHighlightPopup as="button" motion="drop" outlined animate="hover"> Drop </UiHighlightPopup>
    <!-- #endregion drop -->
    <!-- #region bounce -->
    <UiHighlightPopup as="button" motion="bounce" outlined animate="hover">Bounce</UiHighlightPopup>
    <!-- #endregion bounce -->
    <!-- #region slide -->
    <UiHighlightPopup as="button" motion="slide" outlined animate="hover"> Slide </UiHighlightPopup>
    <!-- #endregion slide -->
</template>
