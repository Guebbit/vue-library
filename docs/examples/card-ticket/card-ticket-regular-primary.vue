<script setup lang="ts">
import { UiCardTicket } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region event: a link -->
    <UiCardTicket
        href="#booking"
        color="brand"
        animate="hover"
        overline="Evening concert · Doors 19:30"
        title="The Glass Orchestra"
        subtitle="Riverside Hall, main stage"
        :details="[
            { label: 'Date', value: '14 Mar 2027' },
            { label: 'Starts', value: '20:30' },
            { label: 'Price', value: '€ 38.00' }
        ]"
        :stub-details="[
            { label: 'Seat', value: '14A', large: true },
            { label: 'Row', value: 'C' },
            { label: 'Door', value: '2' }
        ]"
        :barcode="{ label: 'Barcode of ticket 004 219 771' }"
        serial="004 219 771"
    />
    <!-- #endregion event -->
    <!-- #region boarding: a route -->
    <UiCardTicket
        color="brand"
        overline="Night train · Coach 7"
        :route="{ from: { code: 'LIS', name: 'Lisbon' }, to: { code: 'OPO', name: 'Porto' } }"
        :details="[
            { label: 'Leaves', value: '22:05' },
            { label: 'Arrives', value: '01:20' },
            { label: 'Passenger', value: 'Ines Carvalho' }
        ]"
        :stub-details="[
            { label: 'Platform', value: '5', large: true },
            { label: 'Berth', value: '31', large: true }
        ]"
        :barcode="{ label: 'Barcode of booking R7 5521 08' }"
        serial="R7 5521 08"
    />
    <!-- #endregion boarding -->
    <!-- #region torn: always torn -->
    <UiCardTicket
        color="brand"
        animate="always"
        :vars="{ 'stub-color': 'var(--on-surface)', 'on-stub-color': 'var(--surface)' }"
        overline="Film club · Season pass"
        title="Ten films, any screen"
        subtitle="Valid until 30 June 2027"
        stamp="Paid"
        :details="[
            { label: 'Member', value: 'Tomas Lindqvist' },
            { label: 'Left', value: '7 of 10' }
        ]"
        figure-label="Entry"
        figure="03"
        :barcode="{ label: 'Barcode of pass 88 104 3' }"
        serial="88 104 3"
    />
    <!-- #endregion torn -->
</template>
