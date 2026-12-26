<script setup lang="ts">
import { UiCard, UiHighlightBorder } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region picture -->
    <UiHighlightBorder
        :as="UiCard"
        href="#card"
        reveal
        animate="hover"
        :vars="{ size: '6px' }"
        title="Fan lake"
        :image="{ src: '/art/card-fan-lake.svg', alt: 'A sailing boat on a lake' }"
        style="max-width: 260px"
    >
        <p>Two hours on the water.</p>
    </UiHighlightBorder>
    <!-- #endregion picture -->
    <!-- #region no-picture -->
    <UiHighlightBorder
        :as="UiCard"
        href="#card"
        :reverse="['bottom', 'left']"
        animate="hover"
        :vars="{ size: '6px' }"
        title="Fan lake"
        :content-attrs="{ style: 'padding-top: var(--card-padding)' }"
        style="max-width: 260px"
    >
        <p>Two hours on the water.</p>
    </UiHighlightBorder>
    <!-- #endregion no-picture -->
</template>
