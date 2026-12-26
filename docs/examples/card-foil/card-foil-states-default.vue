<script setup lang="ts">
import { UiCardFoil } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region mask -->
    <UiCardFoil
        number="No. 014"
        rarity="Etched"
        :image="{ src: '/art/card-foil-moth.svg', alt: 'A pale green moth before a full moon' }"
        title="Lunar Moth"
        text="Only the wings and two stars are foil."
        animate="hover"
        :vars="{ mask: `url('/art/card-foil-moth-mask.svg')` }"
    />
    <!-- #endregion mask -->
    <!-- #region active: selected -->
    <UiCardFoil
        number="No. 008"
        rarity="Chosen"
        :image="{ src: '/art/card-foil-fern.svg', alt: 'Three fern leaves in morning light' }"
        title="Glass Fern"
        animate="active"
        active
    >
        <template #emblem>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.200-3.700-6.200 3.700 1.600-7L2 9.300l7.100-.700z"
                />
            </svg>
        </template>
    </UiCardFoil>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiCardFoil
        number="No. 031"
        rarity="Locked"
        :image="{ src: '/art/card-foil-koi.svg', alt: 'Two koi circling in a pond' }"
        title="Twin Koi"
        text="Win three matches to open it."
        animate="hover"
        disabled
    />
    <!-- #endregion disabled -->
</template>
