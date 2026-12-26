<script setup lang="ts">
import { UiCardGlow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region once: once, then still -->
    <UiCardGlow
        animate="once"
        :vars="{ lap: '2.4s' }"
        overline="Arrived"
        title="Your export is ready"
    >
        <p>The ring turns once, for not quite five seconds.</p>
    </UiCardGlow>
    <!-- #endregion once -->
    <!-- #region active: selected -->
    <UiCardGlow animate="active" active overline="Selected" title="Team">
        <p>The ring is open while the card is active.</p>
    </UiCardGlow>
    <!-- #endregion active -->
</template>
