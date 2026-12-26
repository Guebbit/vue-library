<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiField, UiPanelStrips } from '@guebbit/vue-ui';

const season = ref<string | null>(null);

const shore = ref<string | null>(null);

const sent = ref('nothing yet');

const seasons = [
    {
        value: 'spring',
        title: 'Spring',
        text: 'Snow on the peaks, flowers at the pier.',
        image: { src: '/art/panel-strips-dawn.svg', alt: '' }
    },
    {
        value: 'summer',
        title: 'Summer',
        text: 'Warm water, and boats until late.',
        image: { src: '/art/panel-strips-noon.svg', alt: '' }
    },
    {
        value: 'autumn',
        title: 'Autumn',
        text: 'Quiet weeks with the best light.',
        image: { src: '/art/panel-strips-golden.svg', alt: '' }
    }
];

/** Shows what a server would get. */
const send = ({ currentTarget }: Event): void => {
    const data = new FormData(currentTarget as HTMLFormElement);
    sent.value = [...data].map(([key, value]) => `${key}=${value as string}`).join(', ');
};
</script>

<template>
    <!-- #region form -->
    <form style="display: grid; gap: 16px; width: 100%" @submit.prevent="send">
        <UiPanelStrips
            v-model="season"
            mode="choice"
            label="Season"
            name="season"
            required
            :items="seasons"
        />
        <div style="display: flex; gap: 12px">
            <UiButton type="reset" variant="tonal" animate="hover">Start again</UiButton>
            <UiButton type="submit" animate="hover">Book</UiButton>
        </div>
        <div>
            Held: <output aria-label="Held">{{ season ?? 'none' }}</output>
        </div>
        <div>
            Sent: <output aria-label="Sent">{{ sent }}</output>
        </div>
    </form>
    <!-- #endregion form -->
    <!-- #region field -->
    <UiField
        label="When do you come?"
        hint="You can change it until May."
        :error="shore ? undefined : 'Choose a season.'"
        required
        style="width: 100%"
    >
        <UiPanelStrips
            v-model="shore"
            mode="choice"
            label="When do you come?"
            name="when"
            :items="seasons"
        />
    </UiField>
    <!-- #endregion field -->
</template>
