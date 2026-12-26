<script setup lang="ts">
import { UiBlockquote } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region quote-left: left -->
    <UiBlockquote quotes="left" cite="Left" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion quote-left -->
    <!-- #region quote-right: right -->
    <UiBlockquote quotes="right" cite="Right" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion quote-right -->
    <!-- #region quote-double: both -->
    <UiBlockquote quotes="both" cite="Both" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion quote-double -->
    <!-- #region quote-sides: sides -->
    <UiBlockquote quotes="both" quote-placement="sides" cite="Both, at the sides" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion quote-sides -->
    <!-- #region center-quote: center -->
    <UiBlockquote
        quotes="both"
        quote-placement="center"
        cite="Both, in the middle"
        cite-align="center"
        animate="hover"
    >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion center-quote -->
</template>
