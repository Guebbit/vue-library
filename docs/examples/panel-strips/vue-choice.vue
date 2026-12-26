<script setup lang="ts">
import { ref } from 'vue';
import { UiPanelStrips } from '@guebbit/vue-ui';

const nights = ref(2);

const stays = [
    {
        value: 1,
        title: 'One night',
        text: 'Arrive for dinner, leave after breakfast.',
        image: { src: '/art/panel-strips-dusk.svg', alt: '' }
    },
    {
        value: 2,
        title: 'Two nights',
        text: 'A whole day on the water in between.',
        image: { src: '/art/panel-strips-noon.svg', alt: '' }
    },
    {
        value: 3,
        title: 'Three nights',
        text: 'Time for the island, and for nothing at all.',
        image: { src: '/art/panel-strips-night.svg', alt: '' }
    }
];
</script>

<template>
    <UiPanelStrips v-model="nights" mode="choice" label="Your stay" :items="stays" />
    <div>
        Nights: <output aria-label="Nights">{{ nights }}</output>
    </div>
</template>
