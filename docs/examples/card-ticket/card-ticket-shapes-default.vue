<script setup lang="ts">
import { UiCardTicket } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiCardTicket
        variant="outlined"
        animate="hover"
        overline="Day ticket · Zone A"
        title="Botanic garden and glasshouse"
        :details="[
            { label: 'Date', value: '2 May 2027' },
            { label: 'Entry', value: 'from 09:00' }
        ]"
        figure-label="Adults"
        figure="2"
        :barcode="{ label: 'Barcode of ticket G 2207 41' }"
        serial="G 2207 41"
    >
        <a href="#garden">See the map</a>
    </UiCardTicket>
    <!-- #endregion outlined -->
    <!-- #region scooped -->
    <UiCardTicket
        edge="scooped"
        overline="Admit one"
        title="Midsummer fair"
        subtitle="Old harbour, gate on the quay"
        :details="[
            { label: 'Day', value: 'Sat 19 Jun' },
            { label: 'Rides', value: '6' }
        ]"
        figure-label="No."
        figure="0417"
        stamp="Keep this part"
        stamp-part="stub"
    />
    <!-- #endregion scooped -->
    <!-- #region coupon -->
    <UiCardTicket
        edge="coupon"
        overline="Spring coupon"
        figure="−20%"
        figure-part="main"
        subtitle="On every order over € 40, once per customer."
        :stub-details="[
            { label: 'Code', value: 'BLOOM-20' },
            { label: 'Until', value: '31 May 2027' }
        ]"
        stamp="One use"
        stamp-part="stub"
    />
    <!-- #endregion coupon -->
    <!-- #region vertical -->
    <UiCardTicket
        stacked
        :vars="{ 'max-width': '19rem' }"
        overline="Ferry · Deck passage"
        :route="{ from: { code: 'NAP', name: 'Naples' }, to: { code: 'PMO', name: 'Palermo' } }"
        :details="[
            { label: 'Sails', value: '20:15' },
            { label: 'Lands', value: '06:30' },
            { label: 'Deck', value: '4' }
        ]"
        :stub-details="[{ label: 'Cabin', value: '218', large: true }]"
        :barcode="{ label: 'Barcode of booking F 90 316' }"
        serial="F 90 316"
    />
    <!-- #endregion vertical -->
</template>
