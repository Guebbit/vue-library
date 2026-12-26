<script setup lang="ts">
import { ref } from 'vue';
import { UiCardChooseOption } from '@guebbit/vue-ui';

const delivery = ref('express');

const extras = ref<string[]>([]);

const deliveries = [
    { value: 'standard', label: 'Standard', note: 'Friday, free' },
    { value: 'express', label: 'Express', note: 'Tomorrow, € 6' },
    { value: 'sunday', label: 'On a Sunday', note: 'Not in your area', disabled: true },
    { value: 'pick-up', label: 'Pick up', note: 'Today, in the shop' }
];

const wishes = [
    { value: 'gift', label: 'Gift wrap', note: '€ 3' },
    { value: 'card', label: 'A written card', note: '€ 1' },
    { value: 'box', label: 'No plastic', note: 'Free' }
];
</script>

<template>
    <!-- #region one: one option -->
    <div>
        <UiCardChooseOption
            v-model="delivery"
            title="How should it arrive?"
            :options="deliveries"
        />
        <div style="margin-top: 16px">
            Chosen: <output aria-label="Delivery">{{ delivery }}</output>
        </div>
    </div>
    <!-- #endregion one -->
    <!-- #region many: several, with multiple -->
    <div>
        <UiCardChooseOption v-model="extras" multiple title="Anything else?" :options="wishes" />
        <div style="margin-top: 16px">
            Chosen: <output aria-label="Extras">{{ extras.join(', ') || 'nothing' }}</output>
        </div>
    </div>
    <!-- #endregion many -->
</template>
