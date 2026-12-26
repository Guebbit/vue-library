<script setup lang="ts">
import { UiButton, UiHighlightBorder } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region top-bottom -->
    <UiHighlightBorder
        :as="UiButton"
        :lines="['top', 'bottom']"
        reverse="bottom"
        invert
        animate="hover"
    >
        Top bottom
    </UiHighlightBorder>
    <!-- #endregion top-bottom -->
    <!-- #region corners -->
    <UiHighlightBorder :as="UiButton" :reverse="['bottom', 'left']" invert animate="hover">
        Corners
    </UiHighlightBorder>
    <!-- #endregion corners -->
    <!-- #region reveal -->
    <UiHighlightBorder :as="UiButton" reveal invert animate="hover"> Reveal </UiHighlightBorder>
    <!-- #endregion reveal -->
</template>
