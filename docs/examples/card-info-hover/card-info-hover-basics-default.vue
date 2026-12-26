<script setup lang="ts">
import { UiCardInfoHover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiCardInfoHover animate="hover" title="Lorem Ipsum" :heading-level="4" style="height: 300px">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor
        </p>
    </UiCardInfoHover>
    <!-- #endregion default -->
    <!-- #region image -->
    <UiCardInfoHover
        animate="hover"
        title="Lorem Ipsum"
        :heading-level="4"
        :image="{ src: 'https://placedog.net/800/600', alt: '' }"
        style="height: 300px"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor
        </p>
    </UiCardInfoHover>
    <!-- #endregion image -->
    <!-- #region plain -->
    <UiCardInfoHover
        variant="plain"
        elevation="flat"
        :border="{ when: 'hover' }"
        animate="hover"
        title="Lorem Ipsum"
        :heading-level="4"
        style="height: 300px"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor
        </p>
    </UiCardInfoHover>
    <!-- #endregion plain -->
    <!-- #region link -->
    <UiCardInfoHover
        animate="hover"
        title="Lorem Ipsum"
        :heading-level="4"
        :focusable="false"
        style="height: 300px"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor.
            <a href="#use" style="color: inherit">Read more</a>
        </p>
    </UiCardInfoHover>
    <!-- #endregion link -->
    <!-- #region long-text -->
    <UiCardInfoHover
        animate="hover"
        title="Lorem Ipsum"
        :heading-level="4"
        scrollable
        style="width: 280px; max-width: 100%; height: 300px"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCardInfoHover>
    <!-- #endregion long-text -->
</template>
