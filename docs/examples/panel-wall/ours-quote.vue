<script setup lang="ts">
import { UiPanelWall, UiPanelWallQuote } from '@guebbit/vue-ui';

const cards = [
    {
        quote: 'The first tool my team opens without being asked.',
        author: 'Jonas',
        job: 'Studio owner',
        avatar: { src: '/art/panel-wall-moon.svg', alt: '' }
    },
    {
        image: {
            src: '/art/panel-wall-coast.svg',
            alt: 'A lighthouse on a coast at dusk',
            width: 320,
            height: 240
        },
        author: 'Ines',
        job: 'Freelance illustrator'
    },
    {
        quote: 'Simple where it can be. Deep where it has to be.',
        author: 'Tobias',
        job: 'Engineer',
        initials: 'TO'
    }
];

const words = ['Nobody noticed the move, which was the point.'];
</script>

<template>
    <!-- #region cards: an avatar, a picture, initials -->
    <UiPanelWall :items="cards" label="Three kinds of card" />
    <!-- #endregion cards -->
    <!-- #region caption: a link in the caption, a class of your own -->
    <UiPanelWall :items="words" label="One press quote" :tracks="1">
        <template #item="{ item }">
            <UiPanelWallQuote :quote="item" class="press-card">
                <template #caption>
                    <a href="#field-notes" style="color: inherit">Field Notes Review</a>
                </template>
            </UiPanelWallQuote>
        </template>
    </UiPanelWall>
    <!-- #endregion caption -->
</template>
