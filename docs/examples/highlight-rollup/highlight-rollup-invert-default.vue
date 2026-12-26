<script setup lang="ts">
import { UiButton, UiHighlightRollup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region invert -->
    <UiHighlightRollup :as="UiButton" invert animate="hover">On a filled button</UiHighlightRollup>
    <!-- #endregion invert -->
    <!-- #region invert-skew -->
    <UiHighlightRollup :as="UiButton" from="top-left" invert animate="hover"
        >Slanted</UiHighlightRollup
    >
    <!-- #endregion invert-skew -->
    <!-- #region not-inverted -->
    <UiHighlightRollup :as="UiButton" animate="hover">Not inverted</UiHighlightRollup>
    <!-- #endregion not-inverted -->
</template>
