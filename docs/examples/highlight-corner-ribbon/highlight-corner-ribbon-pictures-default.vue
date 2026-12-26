<script setup lang="ts">
import { UiHighlightCornerRibbon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region new -->
    <div style="position: relative; width: 260px">
        <img
            src="/art/card-foil-koi.svg"
            alt="Two koi in a pond"
            width="260"
            height="260"
            style="display: block; max-width: 100%; object-fit: cover"
        />
        <UiHighlightCornerRibbon corner="top-right" :vars="{ size: '120px' }"
            >New</UiHighlightCornerRibbon
        >
    </div>
    <!-- #endregion new -->
    <!-- #region sale -->
    <div style="position: relative; width: 260px">
        <img
            src="/art/card-foil-fern.svg"
            alt="A green fern"
            width="260"
            height="260"
            style="display: block; max-width: 100%; object-fit: cover"
        />
        <UiHighlightCornerRibbon corner="top-left" :vars="{ size: '120px' }"
            >Sale</UiHighlightCornerRibbon
        >
    </div>
    <!-- #endregion sale -->
    <!-- #region sold-out -->
    <div style="position: relative; width: 260px">
        <img
            src="/art/card-foil-planet.svg"
            alt="A ringed planet"
            width="260"
            height="260"
            style="display: block; max-width: 100%; object-fit: cover"
        />
        <UiHighlightCornerRibbon corner="bottom-right" :vars="{ size: '120px' }"
            >Sold out</UiHighlightCornerRibbon
        >
    </div>
    <!-- #endregion sold-out -->
</template>
