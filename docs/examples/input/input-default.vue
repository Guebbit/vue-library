<script setup lang="ts">
import { UiInput } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiInput placeholder="Outlined input" variant="outlined" animate="hover" />
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <UiInput placeholder="Tonal input" variant="tonal" animate="hover" />
    <!-- #endregion tonal -->
    <!-- #region underlined -->
    <UiInput placeholder="Underlined input" variant="underlined" animate="hover" />
    <!-- #endregion underlined -->
    <!-- #region default -->
    <UiInput placeholder="Default input" animate="hover" />
    <!-- #endregion default -->
    <!-- #region plain -->
    <UiInput placeholder="Plain input" variant="plain" animate="hover" />
    <!-- #endregion plain -->
    <!-- #region rounded -->
    <UiInput placeholder="Rounded input" shape="rounded" animate="hover" />
    <!-- #endregion rounded -->
    <!-- #region pill -->
    <UiInput placeholder="Pill input" variant="tonal" shape="pill" animate="hover" />
    <!-- #endregion pill -->
    <!-- #region flat -->
    <UiInput placeholder="Flat input" elevation="flat" animate="hover" />
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiInput placeholder="Elevated input" elevation="elevated" animate="hover" />
    <!-- #endregion elevated -->
    <!-- #region icon -->
    <UiInput placeholder="With icon" variant="outlined" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiInput>
    <!-- #endregion icon -->
    <!-- #region disabled -->
    <UiInput placeholder="Disabled input" disabled />
    <!-- #endregion disabled -->
</template>
