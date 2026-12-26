<script setup lang="ts">
import { UiCardTicket } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: selected -->
    <UiCardTicket
        overline="Evening concert"
        title="The Glass Orchestra"
        subtitle="Riverside Hall"
        figure-label="Seat"
        figure="14A"
        serial="004 219 771"
        animate="active"
        active
    />
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiCardTicket
        overline="Evening concert"
        title="The Glass Orchestra"
        subtitle="Riverside Hall"
        figure-label="Seat"
        figure="14A"
        serial="004 219 771"
        animate="hover"
        disabled
    />
    <!-- #endregion disabled -->
</template>
