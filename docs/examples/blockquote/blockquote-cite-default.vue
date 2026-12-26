<script setup lang="ts">
import { UiBlockquote } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiBlockquote cite="At the start" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion default -->
    <!-- #region cite-right: right -->
    <UiBlockquote cite="Right" cite-align="right" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion cite-right -->
    <!-- #region cite-center: center -->
    <UiBlockquote cite="Center" cite-align="center" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion cite-center -->
    <!-- #region cite-tag: tag -->
    <UiBlockquote cite="Tag" cite-tag animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion cite-tag -->
    <!-- #region cite-tag-right: tag, right -->
    <UiBlockquote cite="Tag, right" cite-tag cite-align="right" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion cite-tag-right -->
    <!-- #region cite-tag-center: tag, center -->
    <UiBlockquote cite="Tag, center" cite-tag cite-align="center" animate="hover">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion cite-tag-center -->
</template>
