<script setup lang="ts">
import { UiCardFan } from '@guebbit/vue-ui';

const dune = {
    title: 'Amber Dunes',
    text: 'Three days on foot between the ridges, with a guide.',
    href: '#dune',
    image: { src: '/art/card-fan-dune.svg', alt: '', width: 400, height: 320 }
};

const peak = {
    title: 'Violet Pass',
    text: 'A night in the hut, the summit before sunrise.',
    href: '#peak',
    image: { src: '/art/card-fan-peak.svg', alt: '', width: 400, height: 320 }
};

const lake = {
    title: 'Still Lake',
    text: 'Row out at dawn. Bring a coat.',
    href: '#lake',
    image: { src: '/art/card-fan-lake.svg', alt: '', width: 400, height: 320 }
};

const grove = {
    title: 'Old Grove',
    text: 'An easy loop under the tallest firs of the valley.',
    href: '#grove',
    image: { src: '/art/card-fan-grove.svg', alt: '', width: 400, height: 320 }
};

const coast = {
    title: 'North Coast',
    text: 'Cliffs, a lighthouse and a long empty beach.',
    href: '#coast',
    image: { src: '/art/card-fan-coast.svg', alt: '', width: 400, height: 320 }
};
</script>

<template>
    <!-- #region disabled -->
    <UiCardFan :items="[dune, peak, lake, grove, coast]" disabled label="Walks, sold out" />
    <!-- #endregion disabled -->
</template>
