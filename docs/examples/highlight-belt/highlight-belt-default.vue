<script setup lang="ts">
import { UiHighlightBelt } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region plain -->
    <UiHighlightBelt>Featured</UiHighlightBelt>
    <!-- #endregion plain -->
    <!-- #region top -->
    <UiHighlightBelt bend="top">New arrival</UiHighlightBelt>
    <!-- #endregion top -->
    <!-- #region bottom -->
    <UiHighlightBelt bend="bottom">Best seller</UiHighlightBelt>
    <!-- #endregion bottom -->
    <!-- #region top-left-bottom-right -->
    <UiHighlightBelt :bend="['top-left', 'bottom-right']">Editor's choice</UiHighlightBelt>
    <!-- #endregion top-left-bottom-right -->
    <!-- #region top-right-bottom-left -->
    <UiHighlightBelt :bend="['top-right', 'bottom-left']">Staff pick</UiHighlightBelt>
    <!-- #endregion top-right-bottom-left -->
    <!-- #region top-bottom -->
    <UiHighlightBelt :bend="['top', 'bottom']">Limited edition</UiHighlightBelt>
    <!-- #endregion top-bottom -->
</template>
