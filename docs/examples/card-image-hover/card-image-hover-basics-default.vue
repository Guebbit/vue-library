<script setup lang="ts">
import { UiCard, UiCardImageHover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default: an icon -->
    <UiCardImageHover height="600px" animate="hover">
        <template #media>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiCard title="Title of lorem ipsum" :heading-level="2">
            <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion default -->
    <!-- #region photo -->
    <UiCardImageHover
        height="600px"
        :image="{ src: 'https://placedog.net/1000/1000', alt: '' }"
        animate="hover"
    >
        <UiCard title="Title of lorem ipsum" :heading-level="2">
            <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion photo -->
    <!-- #region media-card: a card -->
    <UiCardImageHover height="600px" animate="hover">
        <template #media>
            <UiCard
                title="Title of lorem ipsum"
                :heading-level="2"
                style="--main-color: 255 152 0; --on-main-color: 0 0 0"
            >
                <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
            </UiCard>
        </template>
        <UiCard title="Title of lorem ipsum" :heading-level="2">
            <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion media-card -->
</template>
