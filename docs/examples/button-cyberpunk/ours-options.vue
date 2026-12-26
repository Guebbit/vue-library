<script setup lang="ts">
import { UiButtonCyberpunk } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiButtonCyberpunk animate="always" flicker-text="on air"> Live </UiButtonCyberpunk>
    <!-- #endregion always -->
    <!-- #region selected -->
    <UiButtonCyberpunk animate="active" pressed flicker-text="armed"> Alarm </UiButtonCyberpunk>
    <!-- #endregion selected -->
</template>
