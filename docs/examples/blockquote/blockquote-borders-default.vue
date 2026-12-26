<script setup lang="ts">
import { UiBlockquote } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region border-left: left -->
    <UiBlockquote border="left" cite="Left" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion border-left -->
    <!-- #region border-sides: left and right -->
    <UiBlockquote :border="['left', 'right']" cite="Left and right" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion border-sides -->
    <!-- #region border-top-bottom: top and bottom -->
    <UiBlockquote :border="['top', 'bottom']" cite="Top and bottom" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion border-top-bottom -->
    <!-- #region border-all: all four -->
    <UiBlockquote :border="['left', 'right', 'top', 'bottom']" cite="All four" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion border-all -->
    <!-- #region border-background: own background -->
    <UiBlockquote
        border="left"
        cite="Left, with your own background"
        :style="{ backgroundColor: 'rgba(var(--primary) / .1)' }"
    >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion border-background -->
</template>
