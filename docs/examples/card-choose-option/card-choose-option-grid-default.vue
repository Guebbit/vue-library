<script setup lang="ts">
import { UiCardChooseOption } from '@guebbit/vue-ui';

const options = [
    { value: 'standard', label: 'Standard', note: 'Lorem ipsum dolor' },
    { value: 'express', label: 'Express', note: 'Sit amet consectetur' },
    { value: 'pick-up', label: 'Pick up', note: 'Adipiscing elit' },
    { value: 'off', label: 'Disabled', note: 'Disabled Lorem Ipsum', disabled: true }
];
</script>

<template>
    <!-- #region grid -->
    <UiCardChooseOption
        layout="grid"
        title="Choose delivery"
        subtitle="Subtitle of lorem ipsum"
        :options="options"
        model-value="standard"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
        <template #mark>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardChooseOption>
    <!-- #endregion grid -->
</template>
