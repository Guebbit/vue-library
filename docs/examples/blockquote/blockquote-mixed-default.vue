<script setup lang="ts">
import { UiBlockquote } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region quotes-cite-tag: marks and tag -->
    <UiBlockquote
        quotes="both"
        quote-placement="center"
        cite="Marks and tag in the middle"
        cite-tag
        cite-align="center"
        animate="hover"
    >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion quotes-cite-tag -->
    <!-- #region border-quotes: borders, marks, tag -->
    <UiBlockquote
        :border="['left', 'right', 'top', 'bottom']"
        quotes="both"
        cite="Borders, marks and tag"
        cite-tag
        animate="hover"
    >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    </UiBlockquote>
    <!-- #endregion border-quotes -->
</template>
