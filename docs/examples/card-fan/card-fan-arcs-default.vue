<script setup lang="ts">
import { UiCardFan } from '@guebbit/vue-ui';

const lake = {
    title: 'Still Lake',
    text: 'Row out at dawn. Bring a coat.',
    href: '#lake',
    image: { src: '/art/card-fan-lake.svg', alt: '', width: 400, height: 320 }
};

const coast = {
    title: 'North Coast',
    text: 'Cliffs, a lighthouse and a long empty beach.',
    href: '#coast',
    image: { src: '/art/card-fan-coast.svg', alt: '', width: 400, height: 320 }
};

const grove = {
    title: 'Old Grove',
    text: 'An easy loop under the tallest firs of the valley.',
    href: '#grove',
    image: { src: '/art/card-fan-grove.svg', alt: '', width: 400, height: 320 }
};

const dune = {
    title: 'Amber Dunes',
    text: 'Three days on foot between the ridges, with a guide.',
    href: '#dune',
    image: { src: '/art/card-fan-dune.svg', alt: '', width: 400, height: 320 }
};

const night = {
    title: 'City by Night',
    text: 'Roofs, late kitchens and the last tram home.',
    href: '#night',
    image: { src: '/art/card-fan-night.svg', alt: '', width: 400, height: 320 }
};

const peak = {
    title: 'Violet Pass',
    text: 'A night in the hut, the summit before sunrise.',
    href: '#peak',
    image: { src: '/art/card-fan-peak.svg', alt: '', width: 400, height: 320 }
};

const field = {
    title: 'Rose Fields',
    text: 'Open in May only, when the whole hill is in flower.',
    href: '#field',
    image: { src: '/art/card-fan-field.svg', alt: '', width: 400, height: 320 }
};
</script>

<template>
    <!-- #region flat -->
    <UiCardFan
        :items="[lake, coast, grove, dune]"
        :vars="{ angle: '2deg', overlap: 0.25 }"
        label="Walks to pick"
    />
    <!-- #endregion flat -->
    <!-- #region tight -->
    <UiCardFan
        :items="[night, peak, field, dune, coast, lake, grove]"
        :vars="{ angle: '7deg', overlap: 0.7, 'card-width': '176px', 'card-min-height': '250px' }"
        label="Walks to pick"
    />
    <!-- #endregion tight -->
    <!-- #region upside-down -->
    <UiCardFan
        :items="[coast, lake, grove, peak, night]"
        :vars="{ angle: '-5deg' }"
        label="Walks to pick"
    />
    <!-- #endregion upside-down -->
</template>
