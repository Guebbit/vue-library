<script setup lang="ts">
import { UiCardFan, UiCardFanCard } from '@guebbit/vue-ui';

const walks = [
    {
        title: 'Still Lake',
        text: 'Row out at dawn. Bring a coat.',
        href: '#lake',
        image: { src: '/art/card-fan-lake.svg', alt: '', width: 400, height: 320 },
        price: '€ 40'
    },
    {
        title: 'North Coast',
        text: 'Cliffs, a lighthouse and a long empty beach.',
        href: '#coast',
        image: { src: '/art/card-fan-coast.svg', alt: '', width: 400, height: 320 },
        price: '€ 55'
    },
    {
        title: 'Violet Pass',
        text: 'A night in the hut, the summit before sunrise.',
        href: '#peak',
        image: { src: '/art/card-fan-peak.svg', alt: '', width: 400, height: 320 },
        price: '€ 120'
    }
];
</script>

<template>
    <UiCardFan :items="walks" label="Walks and prices">
        <template #item="{ item, disabled }">
            <UiCardFanCard
                :title="item.title"
                :text="item.text"
                :image="item.image"
                :href="item.href"
                :disabled="disabled"
            >
                <span style="margin-top: auto">{{ item.price }}</span>
            </UiCardFanCard>
        </template>
    </UiCardFan>
</template>
