<script setup lang="ts">
import { UiHighlightBorder } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiHighlightBorder :lines="['top', 'bottom']" reverse="bottom" animate="always">
        Always
    </UiHighlightBorder>
    <!-- #endregion always -->
    <!-- #region on-active: active -->
    <UiHighlightBorder :lines="['top', 'bottom']" reverse="bottom" animate="active" active>
        While active
    </UiHighlightBorder>
    <!-- #endregion on-active -->
    <!-- #region link -->
    <UiHighlightBorder href="#states" :lines="['top', 'bottom']" reverse="bottom" animate="hover">
        On a link
    </UiHighlightBorder>
    <!-- #endregion link -->
    <!-- #region button -->
    <UiHighlightBorder as="button" :lines="['top', 'bottom']" reverse="bottom" animate="hover">
        On a button
    </UiHighlightBorder>
    <!-- #endregion button -->
    <!-- #region inside -->
    <UiHighlightBorder :lines="['top', 'bottom']" reverse="bottom" animate="hover">
        Around <a href="#states">a link</a>
    </UiHighlightBorder>
    <!-- #endregion inside -->
    <!-- #region disabled -->
    <UiHighlightBorder
        as="button"
        :lines="['top', 'bottom']"
        reverse="bottom"
        animate="hover"
        disabled
    >
        Disabled
    </UiHighlightBorder>
    <!-- #endregion disabled -->
</template>
