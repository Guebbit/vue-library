<script setup lang="ts">
/**
 * `v-model:paused` with the right and the wrong `ref`, and the item in the slot. Compiled by
 * `npm run type-check`, never run.
 */
import { ref } from 'vue';
import { UiPanelWall } from '@guebbit/vue-ui';

const paused = ref(false);

const text = ref('no');

const reviews = [{ words: 'Fast.' }] as const;
</script>

<template>
    <UiPanelWall v-model:paused="paused" :items="reviews" label="Reviews" animate="always">
        <template #item="{ item, copy }">
            <p>{{ item.words.trim() }}{{ copy }}</p>
            <!-- @vue-expect-error an item has no such field -->
            <p :id="item.author" />
        </template>
    </UiPanelWall>
    <!-- @vue-expect-error a text is no yes or no -->
    <UiPanelWall v-model:paused="text" :items="reviews" label="Reviews" />
</template>
