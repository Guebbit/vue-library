<script setup lang="ts">
import { UiCardTicket } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region whole: the whole ticket -->
    <UiCardTicket
        overline="Night train"
        title="Lisbon to Porto"
        :route="{ from: { code: 'LIS', name: 'Lisbon' }, to: { code: 'OPO', name: 'Porto' } }"
        figure-label="Berth"
        figure="31"
        :barcode="{ label: 'Barcode of booking R7 5521 08' }"
        serial="R7 5521 08"
        to="/trains/r7"
        animate="hover"
    />
    <!-- #endregion whole -->
    <!-- #region title: a link in the title -->
    <UiCardTicket
        overline="Evening concert"
        subtitle="Riverside Hall"
        figure-label="Seat"
        figure="14A"
        animate="hover"
    >
        <template #title><a href="#booking">The Glass Orchestra</a></template>
    </UiCardTicket>
    <!-- #endregion title -->
    <!-- #region current: the open page -->
    <UiCardTicket
        overline="Evening concert"
        title="The Glass Orchestra"
        subtitle="Riverside Hall"
        figure-label="Seat"
        figure="14A"
        serial="004 219 771"
        to="/concerts"
        current
        animate="active"
    />
    <!-- #endregion current -->
    <!-- #region disabled -->
    <UiCardTicket
        overline="Evening concert"
        title="The Glass Orchestra"
        subtitle="Riverside Hall"
        figure-label="Seat"
        figure="14A"
        serial="004 219 771"
        href="#booking"
        animate="hover"
        disabled
    />
    <!-- #endregion disabled -->
</template>
