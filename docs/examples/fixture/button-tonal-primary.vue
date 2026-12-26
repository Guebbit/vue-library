<script setup lang="ts">
import { UiFixture } from '../../../src/internal/fixture/UiFixture';
</script>

<template>
    <!-- #region default -->
    <UiFixture variant="tonal" animate="hover" color="brand"> TONAL </UiFixture>
    <!-- #endregion default -->
    <!-- #region icon -->
    <UiFixture variant="tonal" animate="hover" color="brand">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        WITH ICON
    </UiFixture>
    <!-- #endregion icon -->
    <!-- #region selected -->
    <UiFixture variant="tonal" animate="hover" color="brand" aria-pressed="true">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        SELECTED
    </UiFixture>
    <!-- #endregion selected -->
    <!-- #region disabled -->
    <UiFixture variant="tonal" animate="hover" color="brand" disabled>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        DISABLED
    </UiFixture>
    <!-- #endregion disabled -->
    <!-- #region pill -->
    <UiFixture variant="tonal" animate="hover" color="brand" shape="pill">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        PILL
    </UiFixture>
    <!-- #endregion pill -->
    <!-- #region rounded -->
    <UiFixture variant="tonal" animate="hover" color="brand" shape="rounded">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        ROUNDED
    </UiFixture>
    <!-- #endregion rounded -->
    <!-- #region icon-only -->
    <UiFixture variant="tonal" animate="hover" color="brand" icon-only label="Tonal">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiFixture>
    <!-- #endregion icon-only -->
</template>
