<script setup lang="ts">
import { UiCardBook } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region lighthouse -->
    <UiCardBook
        href="#"
        color="brand"
        animate="hover"
        :vars="{
            'image-aspect-ratio': '2 / 3',
            padding: '14px',
            'spine-width': '36px',
            'overlay-opacity': 0.25
        }"
        overline="Vol. 1"
        title="Lantern Point"
        :spine-image="{ src: '/art/panel-wall-coast.svg', alt: '' }"
    >
        <template #media>
            <img alt="" src="/art/panel-wall-coast.svg" style="width: 150px" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 2v13H3ZM13 5l7 10h-7ZM2 17h20l-3 5H5Z" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion lighthouse -->
    <!-- #region moon -->
    <UiCardBook
        href="#"
        color="brand"
        animate="hover"
        :vars="{
            'image-aspect-ratio': '2 / 3',
            padding: '14px',
            'spine-width': '36px',
            'overlay-opacity': 0.25
        }"
        overline="Vol. 2"
        title="Moon Over the Bay"
        :spine-image="{ src: '/art/panel-wall-moon.svg', alt: '' }"
    >
        <template #media>
            <img alt="" src="/art/panel-wall-moon.svg" style="width: 150px" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion moon -->
    <!-- #region peaks -->
    <UiCardBook
        href="#"
        color="brand"
        animate="hover"
        :vars="{
            'image-aspect-ratio': '2 / 3',
            padding: '14px',
            'spine-width': '36px',
            'overlay-opacity': 0.25
        }"
        overline="Vol. 3"
        title="The Violet Peak"
        :spine-image="{ src: '/art/card-fan-peak.svg', alt: '' }"
    >
        <template #media>
            <img alt="" src="/art/card-fan-peak.svg" style="width: 150px" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M1 20 9 6l4.5 7.5L16 10l7 10Z" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion peaks -->
</template>
