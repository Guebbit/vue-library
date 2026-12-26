<script setup lang="ts">
import { UiHighlightLine } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region hover -->
    <UiHighlightLine position="bottom" animate="hover">On hover</UiHighlightLine>
    <!-- #endregion hover -->
    <!-- #region active -->
    <UiHighlightLine position="bottom" animate="active" active>While active</UiHighlightLine>
    <!-- #endregion active -->
    <!-- #region always -->
    <UiHighlightLine position="bottom" animate="always">Always</UiHighlightLine>
    <!-- #endregion always -->
    <!-- #region disabled -->
    <UiHighlightLine position="bottom" animate="hover" disabled>Disabled</UiHighlightLine>
    <!-- #endregion disabled -->
    <!-- #region link -->
    <UiHighlightLine href="#states" position="bottom" animate="hover"
        >Link: hover or Tab</UiHighlightLine
    >
    <!-- #endregion link -->
    <!-- #region inside -->
    <UiHighlightLine position="bottom" animate="hover"
        ><a href="#states">Link inside</a></UiHighlightLine
    >
    <!-- #endregion inside -->
</template>
