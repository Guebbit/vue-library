<script setup lang="ts">
import { UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region media -->
    <UiCard
        href="#"
        media-zoom
        animate="hover"
        :heading-level="2"
        title="The picture grows"
        subtitle="Inside its box, while the card is engaged"
        :image="{ alt: '', src: 'https://placedog.net/1000/600' }"
        style="--image-aspect-ratio: 40%"
    >
        <p>Give the picture to <code>image</code>: its box cuts what grows past it.</p>
    </UiCard>
    <!-- #endregion media -->
    <!-- #region media-left -->
    <UiCard
        href="#"
        direction="media-left"
        media-zoom
        animate="hover"
        :heading-level="2"
        title="Beside the text"
        :image="{ alt: '', src: 'https://placedog.net/800/800' }"
    >
        <p>The same with the media on one side.</p>
    </UiCard>
    <!-- #endregion media-left -->
    <!-- #region background -->
    <UiCard
        href="#"
        elevation="flat"
        overlay
        media-zoom
        animate="hover"
        :heading-level="2"
        title="Behind the text"
        subtitle="A background picture needs no box"
        :background="{ alt: '', src: 'https://placedog.net/1000/1000' }"
    >
        <p>The card itself cuts a <code>background</code>.</p>
    </UiCard>
    <!-- #endregion background -->
</template>
