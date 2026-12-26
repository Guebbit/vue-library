<script setup lang="ts">
import { UiCardFoil } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiCardFoil
        as="article"
        rarity="Rare"
        title="Glass Fern"
        :heading-level="2"
        :image="{ src: '/art/card-foil-fern.svg', alt: 'Three fern leaves in morning light' }"
        animate="always"
    />
    <!-- #endregion always -->
    <!-- #region link-inside: a link inside -->
    <UiCardFoil
        number="No. 014"
        title="Lunar Moth"
        :image="{ src: '/art/card-foil-moth.svg', alt: 'A pale green moth before a full moon' }"
        animate="hover"
    >
        <p style="margin: 12px 0 0">
            <a href="#lunar-moth" style="color: inherit">Read its story</a>
        </p>
    </UiCardFoil>
    <!-- #endregion link-inside -->
    <!-- #region link-disabled: a link that is off -->
    <UiCardFoil
        title="Twin Koi"
        :image="{ src: '/art/card-foil-koi.svg', alt: 'Two koi circling in a pond' }"
        href="#twin-koi"
        animate="hover"
        disabled
    />
    <!-- #endregion link-disabled -->
</template>
