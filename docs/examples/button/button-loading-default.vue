<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButton loading> SAVING </UiButton>
    <!-- #endregion default -->
    <!-- #region tonal -->
    <UiButton variant="tonal" loading> SAVING </UiButton>
    <!-- #endregion tonal -->
    <!-- #region outlined -->
    <UiButton variant="outlined" loading> SAVING </UiButton>
    <!-- #endregion outlined -->
    <!-- #region plain -->
    <UiButton variant="plain" loading> SAVING </UiButton>
    <!-- #endregion plain -->
    <!-- #region pill -->
    <UiButton shape="pill" size="lg" loading> SAVING </UiButton>
    <!-- #endregion pill -->
    <!-- #region icon-only -->
    <UiButton icon-only label="Saving" loading>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion icon-only -->
    <!-- #region chip -->
    <UiButton chip variant="tonal" loading> Syncing </UiButton>
    <!-- #endregion chip -->
</template>
