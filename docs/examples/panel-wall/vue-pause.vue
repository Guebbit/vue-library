<script setup lang="ts">
import { ref } from 'vue';
import { UiPanelWall, UiPanelWallQuote } from '@guebbit/vue-ui';

const isPaused = ref(false);

const reviews = [
    { quote: 'It does one thing, and does it well.', author: 'Ada', href: '/reviews/ada' },
    { quote: 'Quiet, quick and out of the way.', author: 'Oda', href: '/reviews/oda' },
    { quote: 'I stopped keeping a paper list.', author: 'Greta', href: '/reviews/greta' },
    { quote: 'The export just works.', author: 'Samir', href: '/reviews/samir' },
    { quote: 'Fast.', author: 'Noor', href: '/reviews/noor' },
    { quote: 'It paid for itself in the first week.', author: 'Milan', href: '/reviews/milan' }
];
</script>

<template>
    <UiPanelWall
        v-model:paused="isPaused"
        :items="reviews"
        label="Reviews"
        animate="always"
        :vars="{ height: '18em' }"
    >
        <template #item="{ item }">
            <UiPanelWallQuote :quote="item.quote">
                <template #caption>
                    <a :href="item.href" style="color: inherit">{{ item.author }}</a>
                </template>
            </UiPanelWallQuote>
        </template>
    </UiPanelWall>
    <div>
        Paused: <output aria-label="Paused">{{ isPaused }}</output>
    </div>
</template>
