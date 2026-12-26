<script setup lang="ts">
import { UiCardFoil } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiCardFoil
        number="No. 014"
        rarity="Rare"
        :image="{ src: '/art/card-foil-moth.svg', alt: 'A pale green moth before a full moon' }"
        title="Lunar Moth"
        text="Flies only on the three nights around a full moon."
        :details="[
            { label: 'Wingspan', value: '11 cm' },
            { label: 'Element', value: 'Air' },
            { label: 'Season', value: 'Spring' }
        ]"
        color="brand"
        animate="hover"
    >
        <template #emblem>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.200-3.700-6.200 3.700 1.600-7L2 9.300l7.100-.700z"
                />
            </svg>
        </template>
    </UiCardFoil>
    <!-- #endregion default -->
    <!-- #region frame -->
    <UiCardFoil
        number="No. 027"
        rarity="Common"
        :image="{ src: '/art/card-foil-planet.svg', alt: 'A ringed planet in a violet sky' }"
        title="Saffron Giant"
        text="Nine rings of ice, and a storm older than its moons."
        frame-only
        color="brand"
        animate="hover"
    />
    <!-- #endregion frame -->
    <!-- #region link -->
    <UiCardFoil
        :image="{ src: '/art/card-foil-koi.svg', alt: 'Two koi circling in a pond' }"
        title="Twin Koi"
        href="#lunar-moth"
        color="brand"
        animate="hover"
    >
        <template #emblem>II</template>
    </UiCardFoil>
    <!-- #endregion link -->
</template>
