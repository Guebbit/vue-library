<script setup lang="ts">
import { UiCardBook } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region regular -->
    <UiCardBook
        overline="Author name"
        title="Title of the book"
        :heading-level="2"
        :image="{ src: 'https://placedog.net/400/600', alt: '' }"
        :spine-image="{ src: 'https://placedog.net/100/600', alt: '' }"
    >
        <template #footer>
            <img alt="" src="https://placedog.net/100/100" width="100" height="100" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion regular -->
    <!-- #region video -->
    <UiCardBook
        overline="Author name"
        title="Title of the book"
        :heading-level="2"
        :spine-image="{ src: 'https://placedog.net/100/600', alt: '' }"
    >
        <template #media>
            <video preload="metadata" playsinline loop autoplay muted>
                <source
                    src="https://assets.guebbit.com/guebbit/video/normal.mp4"
                    type="video/mp4"
                />
            </video>
        </template>
        <template #footer>
            <img alt="" src="https://placedog.net/100/100" width="100" height="100" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion video -->
    <!-- #region hover -->
    <UiCardBook
        href="#"
        animate="hover"
        overline="Author name"
        title="Title of the book"
        :heading-level="2"
        :image="{ src: 'https://placedog.net/400/600', alt: '' }"
        :spine-image="{ src: 'https://placedog.net/100/600', alt: '' }"
    >
        <template #footer>
            <img alt="" src="https://placedog.net/100/100" width="100" height="100" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion hover -->
    <!-- #region active -->
    <UiCardBook
        animate="active"
        active
        overline="Author name"
        title="Title of the book"
        :heading-level="2"
        :image="{ src: 'https://placedog.net/400/600', alt: '' }"
        :spine-image="{ src: 'https://placedog.net/100/600', alt: '' }"
    >
        <template #footer>
            <img alt="" src="https://placedog.net/100/100" width="100" height="100" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiCardBook
        animate="hover"
        disabled
        overline="Author name"
        title="Title of the book"
        :heading-level="2"
        :image="{ src: 'https://placedog.net/400/600', alt: '' }"
        :spine-image="{ src: 'https://placedog.net/100/600', alt: '' }"
    >
        <template #footer>
            <img alt="" src="https://placedog.net/100/100" width="100" height="100" />
        </template>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCardBook>
    <!-- #endregion disabled -->
</template>
