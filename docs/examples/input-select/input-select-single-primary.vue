<script setup lang="ts">
import { UiInputSelect } from '@guebbit/vue-ui';

const deliveries = [
    { value: 'standard', label: 'Standard', note: '3 to 5 working days, free' },
    { value: 'express', label: 'Express', note: 'Tomorrow before noon, 6 €' },
    { value: 'point', label: 'Pick-up point', note: 'From Thursday, 400 m from you' },
    { value: 'slot', label: 'Chosen hour', note: 'Not in your town yet', disabled: true }
];

const icons: Record<string, string> = {
    standard:
        'M12 2 3 6.5v11L12 22l9-4.5v-11L12 2Zm0 2.2 6 3-6 3-6-3 6-3ZM5 9.1l6 3v7.2l-6-3V9.1Zm8 10.2v-7.2l6-3v7.2l-6 3Z',
    express: 'M13 2 4 14h6l-1 8 9-12h-6l1-8Z',
    point: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z',
    slot: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 2a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm-1 2v5.4l3.8 2.3 1-1.7-2.8-1.7V7h-2Z'
};

const rooms = [
    {
        label: 'First floor',
        options: [
            { value: 'Atlas, 6 seats', label: 'Atlas, 6 seats' },
            { value: 'Birch, 10 seats', label: 'Birch, 10 seats' }
        ]
    },
    {
        label: 'Second floor',
        options: [
            { value: 'Cedar, 4 seats', label: 'Cedar, 4 seats' },
            { value: 'Dune, 16 seats and a screen', label: 'Dune, 16 seats and a screen' },
            { value: 'Ember, closed for works', label: 'Ember, closed for works', disabled: true }
        ]
    }
];

const languages = ['English', 'Italiano', 'Português', 'Norsk', '日本語'].map((name) => ({
    value: name,
    label: name
}));

const orders = ['Newest first', 'Price, low to high', 'Best rated'].map((name) => ({
    value: name,
    label: name
}));

const countries = ['Italy', 'Portugal', 'Norway', 'New Zealand'].map((name) => ({
    value: name,
    label: name
}));

const plans = [{ value: 'Team, 12 seats', label: 'Team, 12 seats' }];
</script>

<template>
    <!-- #region rich -->
    <UiInputSelect
        model-value="express"
        label="Delivery"
        :options="deliveries"
        variant="outlined"
        animate="hover"
        color="brand"
        style="width: 19em"
    >
        <template #icon="{ option }"
            ><svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[option.value]" /></svg
        ></template>
    </UiInputSelect>
    <!-- #endregion rich -->
    <!-- #region groups -->
    <UiInputSelect
        model-value="Birch, 10 seats"
        label="Meeting room"
        :options="rooms"
        variant="tonal"
        shape="rounded"
        animate="hover"
        color="brand"
        style="width: 15em"
    />
    <!-- #endregion groups -->
    <!-- #region filled -->
    <UiInputSelect
        model-value="Português"
        label="Language"
        :options="languages"
        animate="hover"
        color="brand"
        style="width: 12em"
    />
    <!-- #endregion filled -->
    <!-- #region underlined -->
    <UiInputSelect
        label="Sort by"
        :options="orders"
        variant="underlined"
        size="sm"
        animate="hover"
        color="brand"
        style="width: 10em"
    />
    <!-- #endregion underlined -->
    <!-- #region error -->
    <UiInputSelect
        label="Country"
        placeholder="Choose a country"
        :options="countries"
        variant="outlined"
        animate="hover"
        color="brand"
        aria-invalid="true"
        required
        style="width: 15em"
    />
    <!-- #endregion error -->
    <!-- #region disabled -->
    <UiInputSelect
        label="Plan"
        :options="plans"
        variant="outlined"
        disabled
        color="brand"
        style="width: 12em"
    />
    <!-- #endregion disabled -->
</template>
