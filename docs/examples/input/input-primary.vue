<script setup lang="ts">
import { UiInput } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiInput placeholder="Outlined input" variant="outlined" color="brand" animate="hover" />
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <UiInput placeholder="Tonal input" variant="tonal" color="brand" animate="hover" />
    <!-- #endregion tonal -->
    <!-- #region underlined -->
    <UiInput placeholder="Underlined input" variant="underlined" color="brand" animate="hover" />
    <!-- #endregion underlined -->
    <!-- #region default -->
    <UiInput placeholder="Default input" color="brand" animate="hover" />
    <!-- #endregion default -->
    <!-- #region plain -->
    <UiInput placeholder="Plain input" variant="plain" color="brand" animate="hover" />
    <!-- #endregion plain -->
    <!-- #region rounded -->
    <UiInput placeholder="Rounded input" shape="rounded" color="brand" animate="hover" />
    <!-- #endregion rounded -->
    <!-- #region pill -->
    <UiInput placeholder="Pill input" variant="tonal" shape="pill" color="brand" animate="hover" />
    <!-- #endregion pill -->
    <!-- #region flat -->
    <UiInput placeholder="Flat input" elevation="flat" color="brand" animate="hover" />
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiInput placeholder="Elevated input" elevation="elevated" color="brand" animate="hover" />
    <!-- #endregion elevated -->
    <!-- #region icon -->
    <UiInput placeholder="With icon" variant="outlined" color="brand" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiInput>
    <!-- #endregion icon -->
    <!-- #region disabled -->
    <UiInput placeholder="Disabled input" color="brand" disabled />
    <!-- #endregion disabled -->
</template>
