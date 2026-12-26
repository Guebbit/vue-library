<script setup lang="ts">
import { UiCard, UiCardFan } from '@guebbit/vue-ui';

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

const field = {
    title: 'Rose Fields',
    text: 'Open in May only, when the whole hill is in flower.',
    href: '#field',
    image: { src: '/art/card-fan-field.svg', alt: '', width: 400, height: 320 }
};

const night = {
    title: 'City by Night',
    text: 'Roofs, late kitchens and the last tram home.',
    href: '#night',
    image: { src: '/art/card-fan-night.svg', alt: '', width: 400, height: 320 }
};

const stories = [
    { title: 'A baker', text: '“It does one thing and it does it on time.”', href: '#story-1' },
    { title: 'A school', text: '“We moved in a weekend. Nobody noticed.”', href: '#story-2' },
    {
        title: 'A workshop',
        text: '“The first tool my whole team opens by itself.”',
        href: '#story-3'
    },
    { title: 'A printer', text: '“Quiet, quick, and it never lost a page.”', href: '#story-4' }
];
</script>

<template>
    <!-- #region hand -->
    <UiCardFan :items="[dune, peak, lake, grove, coast]" color="brand" label="Walks to pick" />
    <!-- #endregion hand -->
    <!-- #region active: one is up -->
    <UiCardFan
        :items="[peak, { ...field, active: true }, night]"
        color="brand"
        label="Walks, one chosen"
    />
    <!-- #endregion active -->
    <!-- #region cards -->
    <UiCardFan :items="stories" color="brand" label="What they say">
        <template #item="{ item }">
            <UiCard :title="item.title" :href="item.href">
                <p>{{ item.text }}</p>
            </UiCard>
        </template>
    </UiCardFan>
    <!-- #endregion cards -->
</template>
