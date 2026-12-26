<script setup lang="ts">
import { UiCardCredit } from '@guebbit/vue-ui';

const italian = {
    number: 'numero della carta',
    holder: 'nome e cognome del titolare della carta',
    expiration: 'data di scadenza',
    securityCode: 'codice di sicurezza',
    valid: 'VALIDA',
    thru: 'FINO AL'
};
</script>

<template>
    <!-- #region front -->
    <UiCardCredit
        holder="Maximiliana Featherstonehaugh."
        number="52008282828282108210"
        expiration="10/2025"
        show-number
    />
    <!-- #endregion front -->
    <!-- #region back -->
    <UiCardCredit
        holder="Maximiliana Featherstonehaugh."
        number="52008282828282108210"
        expiration="10/2025"
        show-number
        animate="always"
    />
    <!-- #endregion back -->
    <!-- #region words: in Italian -->
    <UiCardCredit
        holder="Ada Lovelace"
        number="5200828282828210"
        expiration="10/30"
        label="Carta di credito che finisce con 8210"
        :labels="italian"
    />
    <!-- #endregion words -->
    <!-- #region words-back: in Italian, the back -->
    <UiCardCredit
        holder="Ada Lovelace"
        number="5200828282828210"
        expiration="10/30"
        label="Retro della carta di credito"
        :labels="italian"
        animate="always"
    />
    <!-- #endregion words-back -->
</template>
