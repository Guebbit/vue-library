<script setup lang="ts">
import { UiCardChooseOption } from '@guebbit/vue-ui';

const options = [
    { value: 'standard', label: 'Standard', note: 'Friday, free' },
    { value: 'express', label: 'Express', note: 'Tomorrow, € 6' },
    { value: 'pick-up', label: 'Pick up', note: 'Today, in the shop' },
    { value: 'sunday', label: 'On a Sunday', note: 'Not in your area', disabled: true }
];
</script>

<template>
    <UiCardChooseOption
        title="How should it arrive?"
        subtitle="Order before six, prices with tax"
        :options="options"
        model-value="express"
        color="brand"
    >
        <template #icon="{ option }">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    v-if="option.value === 'standard'"
                    fill-rule="evenodd"
                    d="M3 5h11v3h3.5l3.5 4.5V17h-2a3 3 0 0 1-6 0h-3a3 3 0 0 1-6 0H1V7a2 2 0 0 1 2-2zm4 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm9 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM14 10v3h5l-2-3z"
                />
                <path v-else-if="option.value === 'express'" d="M13 2L4 14h6l-1 8 9-12h-6z" />
                <path
                    v-else-if="option.value === 'pick-up'"
                    fill-rule="evenodd"
                    d="M4 4h16l2 6v2h-1v8H3v-8H2v-2zm2 8v5h6v-5z"
                />
                <path
                    v-else
                    fill-rule="evenodd"
                    d="M5 4h2V2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 6v10h14V10z"
                />
            </svg>
        </template>
    </UiCardChooseOption>
</template>
