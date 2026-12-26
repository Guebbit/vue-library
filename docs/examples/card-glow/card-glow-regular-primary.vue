<script setup lang="ts">
import { UiButton, UiCardGlow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiCardGlow
        color="brand"
        animate="hover"
        overline="New"
        title="Live captions"
        subtitle="Every call, in forty languages"
    >
        <p>Words appear as they are spoken, and the whole talk is saved as text you can search.</p>
        <template #footer>
            <UiButton>Turn it on</UiButton>
        </template>
    </UiCardGlow>
    <!-- #endregion default -->
    <!-- #region link -->
    <UiCardGlow
        href="#assistant"
        color="brand"
        animate="hover"
        overline="Beta"
        title="Ask the archive"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" />
                <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
            </svg>
        </template>
        <p>Ten years of reports answer in plain words, each with the page it was read from.</p>
    </UiCardGlow>
    <!-- #endregion link -->
    <!-- #region media -->
    <UiCardGlow
        color="brand"
        animate="hover"
        :vars="{ 'image-aspect-ratio': '16 / 9' }"
        :image="{
            src: '/art/card-glow-orbit.svg',
            alt: 'A small planet and its two rings over a night sky'
        }"
        title="Night mode for maps"
        subtitle="Out on the 3rd of March"
    >
        <p>Roads stay bright and the rest goes quiet, so a glance is enough.</p>
    </UiCardGlow>
    <!-- #endregion media -->
</template>
