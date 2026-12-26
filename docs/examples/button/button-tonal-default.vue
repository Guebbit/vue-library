<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButton variant="tonal" animate="hover"> TONAL </UiButton>
    <!-- #endregion default -->
    <!-- #region icon -->
    <UiButton variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        WITH ICON
    </UiButton>
    <!-- #endregion icon -->
    <!-- #region selected -->
    <UiButton variant="tonal" animate="hover" pressed>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        SELECTED
    </UiButton>
    <!-- #endregion selected -->
    <!-- #region disabled -->
    <UiButton variant="tonal" animate="hover" disabled>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        DISABLED
    </UiButton>
    <!-- #endregion disabled -->
    <!-- #region pill -->
    <UiButton variant="tonal" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        PILL
    </UiButton>
    <!-- #endregion pill -->
    <!-- #region rounded -->
    <UiButton variant="tonal" shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        ROUNDED
    </UiButton>
    <!-- #endregion rounded -->
    <!-- #region icon-only -->
    <UiButton icon-only label="Tonal" variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion icon-only -->
</template>
