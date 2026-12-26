<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiField, UiInput } from '@guebbit/vue-ui';

const name = ref('Inês Duarte');

const email = ref('');

const guests = ref<number | null>(2);

const sent = ref('nothing yet');

/** Shows what a server would get. */
const send = ({ currentTarget }: Event): void => {
    const data = new FormData(currentTarget as HTMLFormElement);
    sent.value = [...data]
        .map(([key, value]) => `${key}=${typeof value === 'string' ? value : value.name}`)
        .join(', ');
};
</script>

<template>
    <!-- #region sent: a form to send -->
    <form style="display: grid; gap: 16px; width: 22em; max-width: 100%" @submit.prevent="send">
        <UiField label="Name on the ticket" required>
            <UiInput
                v-model="name"
                name="name"
                autocomplete="name"
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <UiField label="Email" hint="We send the tickets to this address." required>
            <UiInput
                v-model="email"
                type="email"
                name="email"
                autocomplete="email"
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <UiField label="Guests">
            <UiInput
                v-model="guests"
                type="number"
                name="guests"
                min="1"
                max="12"
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <div style="display: flex; gap: 12px; justify-content: flex-end">
            <UiButton type="reset" variant="tonal" animate="hover">Start again</UiButton>
            <UiButton type="submit" animate="hover">Book</UiButton>
        </div>
        <div>
            Held:
            <output aria-label="Held">{{ name }} · {{ email }} · {{ guests ?? 'null' }}</output>
        </div>
        <div>
            Sent: <output aria-label="Sent">{{ sent }}</output>
        </div>
    </form>
    <!-- #endregion sent -->
</template>
