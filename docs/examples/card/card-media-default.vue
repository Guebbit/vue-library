<script setup lang="ts">
import { UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiCard
        animate="hover"
        :heading-level="2"
        title="Title of lorem ipsum"
        :image="{ alt: '', src: 'https://placedog.net/1000/1000' }"
        style="--image-aspect-ratio: 3 / 1"
    >
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <hr class="card-divider" />
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion default -->
    <!-- #region default-bottom -->
    <UiCard animate="hover" style="--image-aspect-ratio: 33%">
        <template #root>
            <div class="card-content">
                <h2 class="card-title">Title of lorem ipsum</h2>
                <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
                <hr class="card-divider" />
                <p>
                    lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                    sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
                    lorem ipsum sit dolor
                </p>
            </div>
            <div class="card-media">
                <img alt="" src="https://placedog.net/1000/1000" />
            </div>
        </template>
    </UiCard>
    <!-- #endregion default-bottom -->
    <!-- #region background -->
    <UiCard
        elevation="flat"
        overlay
        animate="hover"
        :heading-level="2"
        title="Title of lorem ipsum"
        :background="{ alt: '', src: 'https://placedog.net/1000/1000' }"
    >
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion background -->
    <!-- #region left-image -->
    <UiCard
        direction="media-left"
        animate="hover"
        title-placement="header"
        :heading-level="2"
        title="Title of lorem ipsum"
        subtitle="Subtitle of lorem ipsum"
        :image="{ alt: '', src: 'https://placedog.net/1000/1000' }"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion left-image -->
    <!-- #region right-image -->
    <UiCard
        direction="media-right"
        animate="hover"
        title-placement="header"
        :heading-level="2"
        title="Title of lorem ipsum"
        subtitle="Subtitle of lorem ipsum"
        :image="{ alt: '', src: 'https://placedog.net/1000/1000' }"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion right-image -->
    <!-- #region background-hover -->
    <UiCard
        elevation="flat"
        overlay
        animate="hover"
        :heading-level="2"
        title="Hover me to change the image"
        :background="{ alt: '', src: 'https://placedog.net/1000/1000' }"
        :active-image="{ alt: '', src: 'https://placedog.net/800/800' }"
        tabindex="0"
    >
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion background-hover -->
    <!-- #region image-hover -->
    <UiCard
        direction="media-left"
        animate="hover"
        title-placement="header"
        :heading-level="2"
        title="Hover me to change the image"
        subtitle="Subtitle of lorem ipsum"
        :image="{ alt: '', src: 'https://placedog.net/1000/1000' }"
        :active-image="{ alt: '', src: 'https://placedog.net/800/800' }"
        tabindex="0"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion image-hover -->
    <!-- #region video -->
    <UiCard animate="hover" :heading-level="2" title="Title of lorem ipsum">
        <template #media>
            <video preload="metadata" playsinline loop autoplay title="" muted v-bind="{ alt: '' }">
                <source
                    src="https://assets.guebbit.com/guebbit/video/normal.mp4"
                    type="video/mp4"
                />
            </video>
        </template>
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <hr class="card-divider" />
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion video -->
    <!-- #region video-background -->
    <UiCard overlay animate="hover" :heading-level="2" title="Title of lorem ipsum">
        <template #background>
            <video preload="metadata" playsinline loop autoplay title="" muted v-bind="{ alt: '' }">
                <source
                    src="https://assets.guebbit.com/guebbit/video/normal.mp4"
                    type="video/mp4"
                />
            </video>
        </template>
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <hr class="card-divider" />
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion video-background -->
    <!-- #region mix -->
    <UiCard animate="hover" :image="{ alt: '', src: 'https://placedog.net/1000/600' }">
        <template #root>
            <div class="card-container card-has-overlay">
                <div class="card-overlay"></div>
                <img class="card-background" alt="" src="https://placedog.net/800/400" />
                <div class="card-header">
                    <svg class="card-icon" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                    </svg>
                    <span class="card-title">Lorem Ipsum</span>
                    <div class="card-actions">
                        <svg class="card-icon" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" />
                        </svg>
                    </div>
                </div>
                <div class="card-content">
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                </div>
                <div class="card-footer">Footer</div>
            </div>
        </template>
    </UiCard>
    <!-- #endregion mix -->
    <!-- #region rounded -->
    <UiCard
        shape="rounded"
        animate="hover"
        :heading-level="2"
        title="Rounded with an image"
        :image="{ alt: '', src: 'https://placedog.net/1000/600' }"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion rounded -->
</template>
