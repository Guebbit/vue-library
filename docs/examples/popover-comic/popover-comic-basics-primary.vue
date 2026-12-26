<script setup lang="ts">
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region speech -->
    <UiButton size="lg" animate="hover" color="brand" popovertarget="popover-comic-speech-brand"
        >Ask the baker</UiButton
    >
    <UiPopoverComic id="popover-comic-speech-brand" title="Six in the morning" color="brand">
        <p>The rye comes out first. Be here before seven, or the postman has it all.</p>

        <template #actions>
            <UiButton size="sm" variant="tonal" animate="hover" href="#">Keep me a loaf</UiButton>
        </template></UiPopoverComic
    >
    <!-- #endregion speech -->
    <!-- #region thought -->
    <UiButton size="lg" animate="hover" color="brand" popovertarget="popover-comic-thought-brand"
        >What to cook?</UiButton
    >
    <UiPopoverComic id="popover-comic-thought-brand" voice="thought" color="brand">
        <p>Two leeks, half a lemon and the good butter. That is nearly a dinner.</p>
    </UiPopoverComic>
    <!-- #endregion thought -->
    <!-- #region shout -->
    <UiButton size="lg" animate="hover" color="brand" popovertarget="popover-comic-shout-brand"
        >Open the box</UiButton
    >
    <UiPopoverComic id="popover-comic-shout-brand" title="Bingo!" voice="shout" color="brand">
        <p>Your next coffee is on us.</p>
    </UiPopoverComic>
    <!-- #endregion shout -->
</template>
