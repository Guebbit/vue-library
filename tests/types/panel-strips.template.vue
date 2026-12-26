<script setup lang="ts">
/**
 * `v-model` of a choice on each type of `ref`, with the right and the wrong one. Compiled by
 * `npm run type-check`, never run.
 */
import { ref } from 'vue';
import { UiPanelStrips } from '@guebbit/vue-ui';

const word = ref<'a' | 'b'>('a');

const maybeWord = ref<'a' | 'b' | null>(null);

const text = ref('a');

const count = ref(1);

const yes = ref(false);

const exact: { title: string; value: 'a' | 'b' }[] = [{ title: 'A', value: 'a' }];

const wide = [{ title: 'A', value: 'one' }];

const counted = [{ title: 'A', value: 1 }];

/** Takes the exact type, as an app's own function does. */
const take = (value: 'a' | 'b'): void => {
    word.value = value;
};
</script>

<template>
    <UiPanelStrips v-model="word" mode="choice" label="L" :items="exact" />
    <UiPanelStrips v-model="maybeWord" mode="choice" label="L" :items="exact" name="n" required />
    <UiPanelStrips v-model="text" mode="choice" label="L" :items="wide" />
    <UiPanelStrips v-model="count" mode="choice" label="L" :items="counted" />
    <UiPanelStrips v-model="word" mode="choice" label="L" :items="[{ value: 'a', title: 'A' }]" />
    <UiPanelStrips mode="choice" label="L" model-value="one" :items="wide" />
    <UiPanelStrips
        mode="choice"
        label="L"
        :model-value="word"
        :items="exact"
        @update:model-value="take"
    />
    <UiPanelStrips :items="[{ title: 'A' }]">
        <template #media="{ item, index }">{{ item.title.length + index }}</template>
    </UiPanelStrips>
    <!-- @vue-expect-error a number for a list of words -->
    <UiPanelStrips v-model="count" mode="choice" label="L" :items="exact" />
    <!-- @vue-expect-error a word for a list of numbers -->
    <UiPanelStrips v-model="word" mode="choice" label="L" :items="counted" />
    <!-- @vue-expect-error yes or no is no value -->
    <UiPanelStrips v-model="yes" mode="choice" label="L" :items="exact" />
    <!-- @vue-expect-error a value the ref cannot hold -->
    <UiPanelStrips v-model="word" mode="choice" label="L" :items="[{ value: 'c', title: 'C' }]" />
    <!-- @vue-expect-error links hold no value -->
    <UiPanelStrips v-model="word" mode="links" label="L" :items="[{ href: '#', title: 'A' }]" />
</template>
