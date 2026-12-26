<script setup lang="ts">
import { UiHighlightPopup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiHighlightPopup as="button" motion="horizontal" outlined animate="always">
        Always
    </UiHighlightPopup>
    <!-- #endregion always -->
    <!-- #region on-active: active -->
    <UiHighlightPopup
        as="button"
        motion="horizontal"
        outlined
        animate="active"
        active
        aria-pressed="true"
    >
        While active
    </UiHighlightPopup>
    <!-- #endregion on-active -->
    <!-- #region link -->
    <UiHighlightPopup href="#states" motion="horizontal" outlined animate="hover">
        On a link
    </UiHighlightPopup>
    <!-- #endregion link -->
    <!-- #region disabled -->
    <UiHighlightPopup as="button" motion="horizontal" outlined animate="hover" disabled>
        Disabled
    </UiHighlightPopup>
    <!-- #endregion disabled -->
</template>
