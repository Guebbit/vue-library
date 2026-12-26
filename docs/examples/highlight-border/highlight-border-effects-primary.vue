<script setup lang="ts">
import { UiHighlightBorder } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region top-bottom -->
    <UiHighlightBorder :lines="['top', 'bottom']" color="brand" animate="hover">
        Top bottom
    </UiHighlightBorder>
    <!-- #endregion top-bottom -->
    <!-- #region left-right -->
    <UiHighlightBorder :lines="['left', 'right']" color="brand" animate="hover">
        Left right
    </UiHighlightBorder>
    <!-- #endregion left-right -->
    <!-- #region corners -->
    <UiHighlightBorder :reverse="['bottom', 'left']" color="brand" animate="hover">
        Corners
    </UiHighlightBorder>
    <!-- #endregion corners -->
    <!-- #region spiral -->
    <UiHighlightBorder :reverse="['bottom', 'right']" color="brand" animate="hover">
        Spiral
    </UiHighlightBorder>
    <!-- #endregion spiral -->
    <!-- #region reveal -->
    <UiHighlightBorder reveal color="brand" animate="hover"> Reveal </UiHighlightBorder>
    <!-- #endregion reveal -->
    <!-- #region gradient -->
    <UiHighlightBorder
        :reverse="['bottom', 'left']"
        color="brand"
        animate="hover"
        :vars="{ background: 'linear-gradient(-45deg, #00bcd4, #ff9800)' }"
    >
        Gradient
    </UiHighlightBorder>
    <!-- #endregion gradient -->
</template>
