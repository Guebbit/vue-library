<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButton animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        DEFAULT
    </UiButton>
    <!-- #endregion default -->
    <!-- #region disabled -->
    <UiButton animate="hover" disabled>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        DISABLED
    </UiButton>
    <!-- #endregion disabled -->
    <!-- #region image -->
    <UiButton animate="hover">
        <template #icon>
            <img alt="" src="https://placedog.net/100/100" />
        </template>
        IMAGE
    </UiButton>
    <!-- #endregion image -->
    <!-- #region rounded -->
    <UiButton shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        ROUNDED
    </UiButton>
    <!-- #endregion rounded -->
    <!-- #region circular -->
    <UiButton shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        CIRCULAR
    </UiButton>
    <!-- #endregion circular -->
    <!-- #region pill -->
    <UiButton shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        PILL
    </UiButton>
    <!-- #endregion pill -->
    <!-- #region flat -->
    <UiButton elevation="flat" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        FLAT
    </UiButton>
    <!-- #endregion flat -->
    <!-- #region plain -->
    <UiButton variant="plain" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        PLAIN
    </UiButton>
    <!-- #endregion plain -->
    <!-- #region plain-flat -->
    <UiButton variant="plain" elevation="flat" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        PLAIN & FLAT
    </UiButton>
    <!-- #endregion plain-flat -->
    <!-- #region transparent -->
    <UiButton variant="transparent" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        TRANSPARENT
    </UiButton>
    <!-- #endregion transparent -->
    <!-- #region elevated -->
    <UiButton elevation="elevated" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        ELEVATED
    </UiButton>
    <!-- #endregion elevated -->
    <!-- #region outlined -->
    <UiButton variant="outlined" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        OUTLINED
    </UiButton>
    <!-- #endregion outlined -->
</template>
