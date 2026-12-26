<script setup lang="ts">
import { UiPanelWall } from '@guebbit/vue-ui';

const quotes = [
    {
        quote: 'The first tool my team opens without being asked.',
        author: 'Jonas',
        job: 'Studio owner',
        initials: 'JO'
    },
    { quote: 'Fast.', author: 'Noor', job: 'Courier', initials: 'NO' },
    {
        quote: 'I showed it to my father. He uses it more than I do now.',
        author: 'Yara',
        job: 'Nurse',
        initials: 'YA'
    }
];

/** Enough for columns as tall as the wall. */
const more = [
    ...quotes,
    {
        quote: 'Quiet, quick and out of the way.',
        author: 'Oda',
        job: 'Writer',
        initials: 'OD'
    },
    {
        quote: 'The export just works. I checked three times because I did not believe it.',
        author: 'Samir',
        job: 'Accountant',
        initials: 'SA'
    },
    {
        quote: 'Simple where it can be. Deep where it has to be.',
        author: 'Tobias',
        job: 'Engineer',
        initials: 'TO'
    }
];
</script>

<template>
    <!-- #region on-active: active -->
    <UiPanelWall
        :items="more"
        label="Moving while active"
        animate="active"
        active
        :vars="{ height: '14em' }"
    />
    <!-- #endregion on-active -->
    <!-- #region waiting: not active yet -->
    <UiPanelWall :items="quotes" label="Waiting to be active" animate="active" />
    <!-- #endregion waiting -->
    <!-- #region disabled -->
    <UiPanelWall :items="quotes" label="Disabled" animate="always" disabled />
    <!-- #endregion disabled -->
</template>
