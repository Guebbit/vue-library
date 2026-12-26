<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDialog, UiField, UiInput, UiInputSelectList } from '@guebbit/vue-ui';

const cities = [
    { value: 'lisbon', label: 'Lisbon' },
    { value: 'bergen', label: 'Bergen' },
    { value: 'porto', label: 'Porto' }
];

const isOpen = ref(false);

const name = ref('');

const stops = ref<string[]>(['porto']);

const sent = ref('nothing yet');

/** Stands for a request to your server. */
const send = () => {
    sent.value = `${name.value}: ${stops.value.join(', ')}`;
    isOpen.value = false;
};
</script>

<template>
    <UiButton animate="hover" @click="isOpen = true">Plan a trip</UiButton>
    <UiDialog
        v-model:open="isOpen"
        title="Your trip"
        form-scope="all"
        :content-attrs="{ style: { display: 'grid', gap: '16px' } }"
        @submit.prevent="send"
    >
        <UiField label="Name" required>
            <UiInput v-model="name" variant="outlined" animate="hover" autofocus />
        </UiField>
        <UiField label="Stops" hint="As many as you like.">
            <UiInputSelectList
                v-model="stops"
                :options="cities"
                multiple
                popover
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <template #actions>
            <UiButton variant="tonal" animate="hover" @click="isOpen = false">Cancel</UiButton>
            <UiButton type="submit" animate="hover">Send</UiButton>
        </template>
    </UiDialog>
    <div>
        Sent: <output aria-label="Sent">{{ sent }}</output>
    </div>
</template>
