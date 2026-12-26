<script setup lang="ts">
import { UiButton, UiCardFoil } from '@guebbit/vue-ui';
import { ref } from 'vue';

const cards = [
    {
        title: 'Lunar Moth',
        image: { src: '/art/card-foil-moth.svg', alt: 'A pale green moth before a full moon' }
    },
    {
        title: 'Twin Koi',
        image: { src: '/art/card-foil-koi.svg', alt: 'Two koi circling in a pond' }
    }
];

const chosen = ref('Lunar Moth');
</script>

<template>
    <UiCardFoil
        v-for="card in cards"
        :key="card.title"
        :title="card.title"
        :image="card.image"
        animate="active"
        :active="chosen === card.title"
    >
        <UiButton
            variant="tonal"
            size="sm"
            style="margin-top: 12px"
            :pressed="chosen === card.title"
            @click="chosen = card.title"
            >Choose {{ card.title }}</UiButton
        >
    </UiCardFoil>
    <div>
        Chosen: <output aria-label="Chosen">{{ chosen }}</output>
    </div>
</template>
