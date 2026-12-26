<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region icon-svg -->
    <UiButton chip variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Lorem Ipsum Sit Dolor Amet
    </UiButton>
    <!-- #endregion icon-svg -->
    <!-- #region icon-text -->
    <UiButton chip variant="tonal" animate="hover">
        <template #icon> TEXT </template>
        Lorem Ipsum
    </UiButton>
    <!-- #endregion icon-text -->
    <!-- #region icon-image -->
    <UiButton chip variant="tonal" animate="hover">
        <template #icon>
            <img alt="" src="https://placedog.net/30/30" />
        </template>
        Lorem Ipsum
    </UiButton>
    <!-- #endregion icon-image -->
    <!-- #region rounded -->
    <UiButton chip variant="tonal" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Rounded
    </UiButton>
    <!-- #endregion rounded -->
    <!-- #region chip-xs -->
    <UiButton chip variant="tonal" size="xs" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Extra Small
    </UiButton>
    <!-- #endregion chip-xs -->
    <!-- #region chip-sm -->
    <UiButton chip variant="tonal" size="sm" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Small
    </UiButton>
    <!-- #endregion chip-sm -->
    <!-- #region chip-md -->
    <UiButton chip variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Medium
    </UiButton>
    <!-- #endregion chip-md -->
    <!-- #region chip-lg -->
    <UiButton chip variant="tonal" size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Large
    </UiButton>
    <!-- #endregion chip-lg -->
    <!-- #region chip-xl -->
    <UiButton chip variant="tonal" size="xl" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Extra Large
    </UiButton>
    <!-- #endregion chip-xl -->
    <!-- #region filled -->
    <UiButton chip animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Filled
    </UiButton>
    <!-- #endregion filled -->
    <!-- #region outlined -->
    <UiButton chip variant="outlined" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Outlined
    </UiButton>
    <!-- #endregion outlined -->
    <!-- #region plain -->
    <UiButton chip variant="plain" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Plain
    </UiButton>
    <!-- #endregion plain -->
    <!-- #region no-icon -->
    <UiButton chip variant="tonal" animate="hover"> No icon </UiButton>
    <!-- #endregion no-icon -->
</template>
