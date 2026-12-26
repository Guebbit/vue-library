<script setup lang="ts">
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region speech -->
    <UiButton size="lg" animate="hover" popovertarget="popover-comic-speech-plain"
        >Ask the baker</UiButton
    >
    <UiPopoverComic id="popover-comic-speech-plain" title="Six in the morning">
        <p>The rye comes out first. Be here before seven, or the postman has it all.</p>

        <template #actions>
            <UiButton size="sm" variant="tonal" animate="hover" href="#">Keep me a loaf</UiButton>
        </template></UiPopoverComic
    >
    <!-- #endregion speech -->
    <!-- #region thought -->
    <UiButton size="lg" animate="hover" popovertarget="popover-comic-thought-plain"
        >What to cook?</UiButton
    >
    <UiPopoverComic id="popover-comic-thought-plain" voice="thought">
        <p>Two leeks, half a lemon and the good butter. That is nearly a dinner.</p>
    </UiPopoverComic>
    <!-- #endregion thought -->
    <!-- #region shout -->
    <UiButton size="lg" animate="hover" popovertarget="popover-comic-shout-plain"
        >Open the box</UiButton
    >
    <UiPopoverComic id="popover-comic-shout-plain" title="Bingo!" voice="shout">
        <p>Your next coffee is on us.</p>
    </UiPopoverComic>
    <!-- #endregion shout -->
</template>
