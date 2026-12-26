<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiCardChooseOption } from '@guebbit/vue-ui';

const delivery = ref('standard');

const sent = ref('nothing yet');

const deliveries = [
    { value: 'standard', label: 'Standard', note: 'Friday, free' },
    { value: 'pick-up', label: 'Pick up', note: 'Today, in the shop' }
];

/** Shows what a server would get. */
const send = ({ currentTarget }: Event): void => {
    const data = new FormData(currentTarget as HTMLFormElement);
    sent.value = [...data]
        .map(([key, value]) => `${key}=${typeof value === 'string' ? value : value.name}`)
        .join(', ');
};
</script>

<template>
    <form @submit.prevent="send">
        <UiCardChooseOption v-model="delivery" title="How should it arrive?" :options="deliveries">
            <template #note="{ option }">
                {{ option.note }}
                <a
                    v-if="option.value === 'pick-up'"
                    href="#shops"
                    style="text-decoration: underline"
                    >Which shops?</a
                >
            </template>
        </UiCardChooseOption>
        <input type="hidden" name="delivery" :value="delivery" />
        <div style="display: flex; gap: 12px; margin-block: 16px">
            <UiButton type="submit">Send</UiButton>
            <UiButton type="reset" variant="tonal">Start again</UiButton>
        </div>
        <div>
            Sent: <output aria-label="Sent">{{ sent }}</output>
        </div>
    </form>
</template>
