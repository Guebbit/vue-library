<script setup lang="ts">
import { UiPanelStrips } from '@guebbit/vue-ui';

const pages = [
    {
        to: '/',
        title: 'Home',
        text: 'Where you are now: its strip is open.',
        image: { src: '/art/panel-strips-golden.svg', alt: '' }
    },
    {
        to: '/walks',
        title: 'Walks',
        text: 'Forty of them, by length.',
        image: { src: '/art/panel-strips-noon.svg', alt: '' }
    },
    {
        to: '/huts',
        title: 'Huts',
        text: 'A bed for the night.',
        image: { src: '/art/panel-strips-night.svg', alt: '' }
    }
];
</script>

<template>
    <UiPanelStrips mode="links" label="Pages" :items="pages" animate="hover" />
</template>
