<script setup lang="ts">
import { UiHighlightLine } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region marker -->
    <UiHighlightLine position="marker" animate="hover">Marker</UiHighlightLine>
    <UiHighlightLine position="marker" animate="always">Marker</UiHighlightLine>
    <!-- #endregion marker -->
    <!-- #region link -->
    <UiHighlightLine href="#marker" position="marker" animate="hover"
        >Link: hover or Tab</UiHighlightLine
    >
    <!-- #endregion link -->
    <!-- #region text -->
    <p>
        In a paragraph the mark follows the text:
        <UiHighlightLine position="marker" animate="always"
            >a marked phrase, long enough to run on to the next line of a narrow
            column,</UiHighlightLine
        >
        and the words after it stay as they are.
    </p>
    <!-- #endregion text -->
</template>
