<script setup lang="ts">
import { UiHighlightBelt } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region small -->
    <UiHighlightBelt bend="bottom" :vars="{ 'border-width': '12px', angle: '12px' }"
        >Best seller</UiHighlightBelt
    >
    <!-- #endregion small -->
    <!-- #region long -->
    <UiHighlightBelt bend="bottom"
        >Limited edition: on the shelves until the last day of the month, while stocks
        last</UiHighlightBelt
    >
    <!-- #endregion long -->
</template>
