<script setup lang="ts">
import { UiHighlightLine } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region full -->
    <UiHighlightLine position="full" from="start" animate="hover">Full</UiHighlightLine>
    <!-- #endregion full -->
    <!-- #region left -->
    <UiHighlightLine position="left" from="start" animate="hover">Left</UiHighlightLine>
    <!-- #endregion left -->
    <!-- #region right -->
    <UiHighlightLine position="right" from="start" animate="hover">Right</UiHighlightLine>
    <!-- #endregion right -->
    <!-- #region bottom -->
    <UiHighlightLine position="bottom" from="start" animate="hover">Bottom</UiHighlightLine>
    <!-- #endregion bottom -->
    <!-- #region top -->
    <UiHighlightLine position="top" from="start" animate="hover">Top</UiHighlightLine>
    <!-- #endregion top -->
    <!-- #region middle -->
    <UiHighlightLine position="middle" from="start" animate="hover">Middle</UiHighlightLine>
    <!-- #endregion middle -->
</template>
