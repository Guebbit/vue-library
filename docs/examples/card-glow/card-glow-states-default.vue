<script setup lang="ts">
import { UiCardGlow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: always -->
    <UiCardGlow
        animate="always"
        overline="Your plan"
        title="Studio, yearly"
        subtitle="Renews on the 12th of June"
    >
        <p>Forty hours of sound each month, and every voice of the library.</p>
    </UiCardGlow>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiCardGlow animate="hover" disabled overline="Closed" title="Early access">
        <p>All the places of this round are taken. The next one opens in autumn.</p>
    </UiCardGlow>
    <!-- #endregion disabled -->
    <!-- #region flat -->
    <UiCardGlow elevation="flat" animate="hover" title="Quiet neighbours">
        <p>
            With <code>elevation="flat"</code> the light stays on the edge: nothing falls on the
            page.
        </p>
    </UiCardGlow>
    <!-- #endregion flat -->
</template>
