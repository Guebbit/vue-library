<script setup lang="ts">
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region speech-note -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page title="Meanwhile" placement="top"
            >Your order left the harbour at noon.</UiPopoverComic
        >
        <UiButton variant="tonal">Follow it</UiButton>
    </div>
    <!-- #endregion speech-note -->
    <!-- #region thought-note -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page voice="thought" placement="top"
            >Did I lock the bicycle?</UiPopoverComic
        >
        <UiButton variant="tonal">Look outside</UiButton>
    </div>
    <!-- #endregion thought-note -->
    <!-- #region shout-note -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page voice="shout" title="Last day!" placement="top"
            >Everything on wheels must go.</UiPopoverComic
        >
        <UiButton variant="tonal">To the sale</UiButton>
    </div>
    <!-- #endregion shout-note -->
</template>
