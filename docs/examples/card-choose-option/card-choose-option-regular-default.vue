<script setup lang="ts">
import { UiCardChooseOption } from '@guebbit/vue-ui';

const accounts = [
    {
        label: 'Subtitle of lorem ipsum',
        options: [{ value: 'recommended', label: 'Recommended', note: 'Best Lorem Ipsum' }]
    },
    {
        label: 'Log in to another account',
        options: [
            { value: 'lorem', label: 'Lorem Ipsum', note: 'Sign in to Lorem Ipsum' },
            { value: 'dolor', label: 'Dolor Sit', note: 'Sign in to Dolor Sit' },
            { value: 'off', label: 'Disabled', note: 'Disabled Lorem Ipsum', disabled: true }
        ]
    }
];
</script>

<template>
    <!-- #region default -->
    <UiCardChooseOption title="Choose account" :options="accounts" model-value="recommended">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
        <template #mark>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardChooseOption>
    <!-- #endregion default -->
</template>
