<script setup lang="ts">
import { UiBlockquote } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region centred -->
    <UiBlockquote
        quotes="both"
        quote-placement="center"
        cite="Carl Sandburg"
        cite-tag
        cite-align="center"
        animate="hover"
        color="brand"
        style="font-size: 1.25em"
    >
        The fog comes on little cat feet.
    </UiBlockquote>
    <!-- #endregion centred -->
    <!-- #region border -->
    <UiBlockquote
        border="left"
        cite="Lord Chesterfield"
        animate="hover"
        color="brand"
        style="font-size: 1.25em"
    >
        Whatever is worth doing at all, is worth doing well.
        <br />
    </UiBlockquote>
    <!-- #endregion border -->
    <!-- #region marks -->
    <UiBlockquote
        :border="['top', 'bottom']"
        quotes="both"
        cite="Emily Dickinson"
        cite-align="right"
        animate="hover"
        color="brand"
        style="font-size: 1.25em"
    >
        Hope is the thing with feathers that perches in the soul.
    </UiBlockquote>
    <!-- #endregion marks -->
    <!-- #region frame -->
    <UiBlockquote
        :border="['left', 'right', 'top', 'bottom']"
        cite="Augustus"
        cite-tag
        cite-align="right"
        animate="hover"
        color="brand"
        style="font-size: 1.25em"
    >
        Make haste slowly.
    </UiBlockquote>
    <!-- #endregion frame -->
</template>
