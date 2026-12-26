<script setup lang="ts">
import { UiPanelWall, UiPanelWallQuote } from '@guebbit/vue-ui';

/** What somebody said, in up to three pieces: the middle one is highlighted. */
interface Quote {
    before: string;
    mark?: string;
    after?: string;
    author: string;
    job?: string;
    initials?: string;
}

const quotes: Quote[] = [
    {
        before: 'We moved the whole help centre in a weekend. ',
        mark: 'Nobody noticed',
        after: ', which was the point.',
        author: 'Marta',
        job: 'Support lead',
        initials: 'MA'
    },
    {
        before: 'The first tool my team opens without being asked.',
        author: 'Jonas',
        job: 'Studio owner',
        initials: 'JO'
    },
    {
        before: 'I wrote to support at midnight and had an answer, ',
        mark: 'with a fix',
        after: ', before my coffee.',
        author: 'Ines',
        job: 'Freelance illustrator',
        initials: 'IN'
    },
    {
        before: 'Simple where it can be. Deep where it has to be.',
        author: 'Tobias',
        job: 'Engineer',
        initials: 'TO'
    },
    {
        before: 'Our invoices used to take a day each month. Now they take ',
        mark: 'the time of a tea',
        after: '.',
        author: 'Aiko',
        job: 'Bakery owner',
        initials: 'AI'
    },
    {
        before: 'It does one thing and it does not try to sell me nine others.',
        author: 'Pavel',
        job: 'Photographer',
        initials: 'PA'
    },
    {
        before: 'My students set it up alone. I only found out when the homework arrived ',
        mark: 'on time',
        after: '.',
        author: 'Leila',
        job: 'Teacher',
        initials: 'LE'
    },
    { before: 'Fast.', author: 'Noor', job: 'Courier', initials: 'NO' },
    {
        before: 'We tried four others first. This is the one that was still in use after a month, and the only one my partner did not complain about.',
        author: 'Elio',
        job: 'Shop owner',
        initials: 'EL'
    },
    {
        before: 'I stopped keeping a paper list. That has not happened ',
        mark: 'in twenty years',
        after: '.',
        author: 'Greta',
        job: 'Gardener',
        initials: 'GR'
    },
    {
        before: 'The export just works. I checked three times because I did not believe it.',
        author: 'Samir',
        job: 'Accountant',
        initials: 'SA'
    },
    {
        before: 'Quiet, quick and ',
        mark: 'out of the way',
        after: '.',
        author: 'Oda',
        job: 'Writer',
        initials: 'OD'
    },
    {
        before: 'Half our meetings were about where things are. Those meetings are gone.',
        author: 'Bruno',
        job: 'Site manager',
        initials: 'BR'
    },
    {
        before: 'I showed it to my father. He uses it more than I do now.',
        author: 'Yara',
        job: 'Nurse',
        initials: 'YA'
    },
    {
        before: 'It paid for itself ',
        mark: 'in the first week',
        after: ' of the season.',
        author: 'Milan',
        job: 'Guide',
        initials: 'MI'
    }
];

/** Six of them, for the still wall. */
const few = ['Jonas', 'Pavel', 'Oda', 'Tobias', 'Noor', 'Yara'].flatMap((author) =>
    quotes.filter((quote) => quote.author === author)
);
</script>

<template>
    <!-- #region wall -->
    <UiPanelWall
        :items="quotes"
        label="What people say"
        animate="always"
        pause-label="Pause"
        color="brand"
    >
        <template #item="{ item }">
            <UiPanelWallQuote :author="item.author" :job="item.job" :initials="item.initials"
                >{{ item.before }}<mark v-if="item.mark">{{ item.mark }}</mark
                >{{ item.after }}</UiPanelWallQuote
            >
        </template>
    </UiPanelWall>
    <!-- #endregion wall -->
    <!-- #region still -->
    <UiPanelWall :items="few" label="What people say" color="brand">
        <template #item="{ item }">
            <UiPanelWallQuote :author="item.author" :job="item.job" :initials="item.initials"
                >{{ item.before }}<mark v-if="item.mark">{{ item.mark }}</mark
                >{{ item.after }}</UiPanelWallQuote
            >
        </template>
    </UiPanelWall>
    <!-- #endregion still -->
</template>
