<script setup lang="ts">
import { UiProgressionGear } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region size -->
    <UiProgressionGear animate="hover" :vars="{ size: '48px' }" />
    <!-- #endregion size -->
    <!-- #region duration -->
    <UiProgressionGear animate="hover" :vars="{ duration: '1s' }" />
    <!-- #endregion duration -->
    <!-- #region color -->
    <UiProgressionGear animate="hover" :vars="{ 'main-color': '255 152 0' }" />
    <!-- #endregion color -->
    <!-- #region word -->
    <div style="display: flex; align-items: center; gap: 0.5em">
        <UiProgressionGear animate="always" :vars="{ size: '1.5em' }" />
        Loading
    </div>
    <!-- #endregion word -->
</template>
