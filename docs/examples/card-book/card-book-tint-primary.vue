<script setup lang="ts">
import { UiCardBook } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region tint -->
    <UiCardBook
        href="#"
        color="brand"
        animate="hover"
        :vars="{
            'image-aspect-ratio': '2 / 3',
            padding: '14px',
            'spine-width': '36px',
            'overlay-opacity': 0.8,
            'overlay-color': 'var(--main-color)',
            'on-overlay-color': 'var(--on-main-color)'
        }"
        overline="Vol. 4"
        title="Night Train North"
        :spine-image="{ src: '/art/panel-strips-night.svg', alt: '' }"
    >
        <template #media>
            <img alt="" src="/art/panel-strips-night.svg" style="width: 150px" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion tint -->
    <!-- #region tint-dark -->
    <UiCardBook
        href="#"
        color="brand"
        animate="hover"
        :vars="{
            'image-aspect-ratio': '2 / 3',
            padding: '14px',
            'spine-width': '36px',
            'overlay-opacity': 0.6,
            'overlay-color': '74 14 40'
        }"
        overline="Vol. 5"
        title="Red Dunes"
        :spine-image="{ src: '/art/panel-wall-dunes.svg', alt: '' }"
    >
        <template #media>
            <img alt="" src="/art/panel-wall-dunes.svg" style="width: 150px" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM11 1h2v4h-2ZM11 19h2v4h-2ZM1 11h4v2H1ZM19 11h4v2h-4ZM3.5 5 5 3.5l2.8 2.8-1.5 1.5ZM16.2 17.7l1.5-1.5L20.5 19 19 20.5ZM16.2 6.3 19 3.5 20.5 5l-2.8 2.8ZM3.5 19l2.8-2.8 1.5 1.5L5 20.5Z"
                />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion tint-dark -->
</template>
