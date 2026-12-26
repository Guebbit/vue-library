<script setup lang="ts">
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region speech-note -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page title="Meanwhile" placement="top" color="brand"
            >Your order left the harbour at noon.</UiPopoverComic
        >
        <UiButton variant="tonal" color="brand">Follow it</UiButton>
    </div>
    <!-- #endregion speech-note -->
    <!-- #region thought-note -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page voice="thought" placement="top" color="brand"
            >Did I lock the bicycle?</UiPopoverComic
        >
        <UiButton variant="tonal" color="brand">Look outside</UiButton>
    </div>
    <!-- #endregion thought-note -->
    <!-- #region shout-note -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page voice="shout" title="Last day!" placement="top" color="brand"
            >Everything on wheels must go.</UiPopoverComic
        >
        <UiButton variant="tonal" color="brand">To the sale</UiButton>
    </div>
    <!-- #endregion shout-note -->
</template>
