<script setup lang="ts">
import { UiButton, UiButtonExpressive } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region filled -->
    <UiButton animate="hover">Button</UiButton>
    <UiButtonExpressive animate="hover">Button Expressive</UiButtonExpressive>
    <!-- #endregion filled -->
    <!-- #region outlined -->
    <UiButton variant="outlined" animate="hover">Button</UiButton>
    <UiButtonExpressive variant="outlined" effect="rollup-right" animate="hover">
        Button Expressive
    </UiButtonExpressive>
    <!-- #endregion outlined -->
    <!-- #region elevation -->
    <UiButton elevation="elevated" animate="hover">Button</UiButton>
    <UiButtonExpressive solid push-down animate="hover">Button Expressive</UiButtonExpressive>
    <!-- #endregion elevation -->
</template>
