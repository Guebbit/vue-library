<script setup lang="ts">
import { UiCard, UiHighlightBelt } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region coast -->
    <UiCard variant="outlined" :vars="{ 'image-aspect-ratio': '75%' }">
        <template #media>
            <div><img src="/art/card-fan-coast.svg" alt="A sandy bay" /></div>
        </template>
        <template #root>
            <UiHighlightBelt bend="bottom" color="brand">Open all summer</UiHighlightBelt>
        </template>
        <p>Coast path, 12 km</p>
    </UiCard>
    <!-- #endregion coast -->
    <!-- #region field -->
    <UiCard variant="outlined" :vars="{ 'image-aspect-ratio': '75%' }">
        <template #media>
            <div><img src="/art/card-fan-field.svg" alt="Fields at sunset" /></div>
        </template>
        <template #root>
            <UiHighlightBelt bend="top" color="brand">By bicycle</UiHighlightBelt>
        </template>
        <p>Farm road, 20 km</p>
    </UiCard>
    <!-- #endregion field -->
    <!-- #region peak -->
    <UiCard variant="outlined" :vars="{ 'image-aspect-ratio': '75%' }">
        <template #media>
            <div><img src="/art/card-fan-peak.svg" alt="A snowy peak at dusk" /></div>
        </template>
        <template #root>
            <UiHighlightBelt :bend="['top-left', 'bottom-right']" color="brand"
                >Last places</UiHighlightBelt
            >
        </template>
        <p>Ridge walk, two days</p>
    </UiCard>
    <!-- #endregion peak -->
    <!-- #region grove -->
    <UiCard variant="outlined" :vars="{ 'image-aspect-ratio': '75%' }">
        <template #media>
            <div><img src="/art/card-fan-grove.svg" alt="A green wood" /></div>
        </template>
        <template #root>
            <UiHighlightBelt :bend="['top', 'bottom']" color="brand">New route</UiHighlightBelt>
        </template>
        <p>Forest loop, 5 km</p>
    </UiCard>
    <!-- #endregion grove -->
</template>
