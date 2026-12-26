<script setup lang="ts">
import { UiButton, UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region article -->
    <UiCard
        color="brand"
        shape="rounded"
        media-zoom
        animate="hover"
        title="Across the lake"
        subtitle="Two hours, one sail"
        :image="{ alt: 'A sailing boat on a mountain lake', src: '/art/card-fan-lake.svg' }"
        style="--image-aspect-ratio: 56%"
    >
        <p>The wind comes from the north in the morning and turns at noon.</p>
        <template #actions>
            <UiButton color="surface" size="sm" animate="hover">Book</UiButton>
            <UiButton variant="transparent" size="sm" animate="hover">Map</UiButton>
        </template>
    </UiCard>
    <!-- #endregion article -->
    <!-- #region cover -->
    <UiCard
        href="#peak"
        color="brand"
        shape="rounded"
        overlay
        media-zoom
        animate="hover"
        title="The night ascent"
        subtitle="2 914 m, by head torch"
        :background="{ alt: '', src: '/art/card-fan-peak.svg' }"
        :content-attrs="{ style: 'padding-top: 11em' }"
        :vars="{ 'overlay-opacity': 0.45 }"
    />
    <!-- #endregion cover -->
    <!-- #region side -->
    <UiCard
        href="#grove"
        color="brand"
        shape="rounded"
        direction="media-left"
        media-zoom
        animate="hover"
        title="Fir wood"
        subtitle="An easy round walk, open all year"
        :image="{ alt: 'Fir trees under a pale sun', src: '/art/card-fan-grove.svg' }"
    />
    <!-- #endregion side -->
    <!-- #region note -->
    <UiCard variant="tonal" color="brand" shape="rounded" alert="left" title="Bring a jacket">
        <template #alert>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    fill-rule="evenodd"
                    d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 5h2v2h-2zm0 4h2v6h-2z"
                />
            </svg>
        </template>
        <p>It is ten degrees colder on the water.</p>
    </UiCard>
    <!-- #endregion note -->
</template>
