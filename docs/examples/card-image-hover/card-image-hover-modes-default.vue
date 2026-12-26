<script setup lang="ts">
import { UiCard, UiCardImageHover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region contained -->
    <UiCardImageHover
        height="400px"
        :image="{ src: 'https://placedog.net/1000/1000', alt: '' }"
        contained
        animate="hover"
        scrollable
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
    <!-- #endregion contained -->
    <!-- #region always-open: always open -->
    <UiCardImageHover
        height="400px"
        :image="{ src: 'https://placedog.net/1000/1000', alt: '' }"
        contained
        animate="always"
    >
        <UiCard title="Title of lorem ipsum" :heading-level="2">
            <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor lorem ipsum sit dolor
            </p>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
                lorem ipsum sit dolor
            </p>
            <p><a href="#">Read more</a></p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion always-open -->
</template>
