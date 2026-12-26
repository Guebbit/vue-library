<script setup lang="ts">
import { UiCard, UiHighlightCornerRibbon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region picture -->
    <UiCard
        title="Koi"
        :image="{ src: '/art/card-foil-koi.svg', alt: 'Two koi in a pond' }"
        style="max-width: 260px"
    >
        <template #root>
            <UiHighlightCornerRibbon corner="top-right" size="sm" color="brand"
                >New</UiHighlightCornerRibbon
            >
        </template>
        <p>A print on foil.</p>
    </UiCard>
    <!-- #endregion picture -->
    <!-- #region bottom -->
    <UiCard
        title="Fern"
        :image="{ src: '/art/card-foil-fern.svg', alt: 'A green fern' }"
        style="max-width: 260px"
    >
        <template #root>
            <UiHighlightCornerRibbon corner="bottom-right" size="sm" color="brand"
                >Sold out</UiHighlightCornerRibbon
            >
        </template>
        <p>A print on foil.</p>
    </UiCard>
    <!-- #endregion bottom -->
    <!-- #region no-picture -->
    <UiCard
        title="Workshop"
        :content-attrs="{ style: 'padding-top: var(--card-padding)' }"
        style="max-width: 260px"
    >
        <template #root>
            <UiHighlightCornerRibbon
                corner="top-right"
                size="sm"
                color="brand"
                style="border-radius: 0"
                >New</UiHighlightCornerRibbon
            >
        </template>
        <p>Two evenings, all tools included.</p>
    </UiCard>
    <!-- #endregion no-picture -->
    <!-- #region link -->
    <UiCard
        title="Koi"
        href="#koi"
        :image="{ src: '/art/card-foil-koi.svg', alt: 'Two koi in a pond' }"
        style="max-width: 260px"
    >
        <template #root>
            <UiHighlightCornerRibbon corner="top-left" size="sm" color="brand"
                >Sale</UiHighlightCornerRibbon
            >
        </template>
        <p>A print on foil.</p>
    </UiCard>
    <!-- #endregion link -->
</template>
