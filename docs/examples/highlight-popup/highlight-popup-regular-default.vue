<script setup lang="ts">
import { UiHighlightPopup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region horizontal -->
    <UiHighlightPopup as="button" motion="horizontal" animate="hover">
        Horizontal
    </UiHighlightPopup>
    <!-- #endregion horizontal -->
    <!-- #region vertical -->
    <UiHighlightPopup as="button" motion="vertical" animate="hover"> Vertical </UiHighlightPopup>
    <!-- #endregion vertical -->
    <!-- #region explosion -->
    <UiHighlightPopup as="button" motion="explosion" animate="hover"> Explosion </UiHighlightPopup>
    <!-- #endregion explosion -->
    <!-- #region fill -->
    <UiHighlightPopup as="button" motion="fill" animate="hover"> Fill </UiHighlightPopup>
    <!-- #endregion fill -->
    <!-- #region drop -->
    <UiHighlightPopup as="button" motion="drop" animate="hover"> Drop </UiHighlightPopup>
    <!-- #endregion drop -->
    <!-- #region bounce -->
    <UiHighlightPopup as="button" motion="bounce" animate="hover">
        <span>Bounce</span>
    </UiHighlightPopup>
    <!-- #endregion bounce -->
    <!-- #region slide -->
    <UiHighlightPopup as="button" motion="slide" animate="hover"> Slide </UiHighlightPopup>
    <!-- #endregion slide -->
</template>
