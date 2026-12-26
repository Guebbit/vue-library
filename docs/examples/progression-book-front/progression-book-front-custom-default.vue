<script setup lang="ts">
import { UiProgressionBookFront } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region size -->
    <UiProgressionBookFront label="Loading" :vars="{ size: '48px' }" />
    <!-- #endregion size -->
    <!-- #region duration -->
    <UiProgressionBookFront label="Loading" :vars="{ duration: '2s' }" />
    <!-- #endregion duration -->
    <!-- #region color -->
    <UiProgressionBookFront
        label="Loading"
        :vars="{ 'main-color': '255 152 0', 'on-main-color': '121 85 72' }"
    />
    <!-- #endregion color -->
</template>
