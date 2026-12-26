<script setup lang="ts">
import { UiCardFoil } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region lines -->
    <UiCardFoil
        number="No. 008"
        rarity="Uncommon"
        :image="{ src: '/art/card-foil-fern.svg', alt: 'Three fern leaves in morning light' }"
        title="Glass Fern"
        text="Its leaves ring like thin glass when the wind turns."
        pattern="lines"
        animate="hover"
    />
    <!-- #endregion lines -->
    <!-- #region cracked -->
    <UiCardFoil
        number="No. 027"
        rarity="Shattered"
        :image="{ src: '/art/card-foil-planet.svg', alt: 'A ringed planet in a violet sky' }"
        title="Saffron Giant"
        :details="[
            { label: 'Rings', value: '9' },
            { label: 'Moons', value: '2' }
        ]"
        pattern="cracked"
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
    <!-- #endregion cracked -->
    <!-- #region metal -->
    <UiCardFoil
        number="No. 014"
        rarity="Plated"
        :image="{ src: '/art/card-foil-moth.svg', alt: 'A pale green moth before a full moon' }"
        title="Lunar Moth"
        :details="[
            { label: 'Wingspan', value: '11 cm' },
            { label: 'Element', value: 'Air' }
        ]"
        metal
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
    <!-- #endregion metal -->
    <!-- #region gold -->
    <UiCardFoil
        number="No. 001"
        rarity="Gold"
        :image="{ src: '/art/card-foil-koi.svg', alt: 'Two koi circling in a pond' }"
        title="Twin Koi"
        text="One of fifty, plated in gold."
        metal
        animate="hover"
        :vars="{ 'metal-color': '222 176 62' }"
    >
        <template #emblem>I</template>
    </UiCardFoil>
    <!-- #endregion gold -->
</template>
