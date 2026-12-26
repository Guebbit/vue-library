<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region xs -->
    <UiButton size="xs" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        EXTRA SMALL
    </UiButton>
    <!-- #endregion xs -->
    <!-- #region sm -->
    <UiButton size="sm" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        SMALL
    </UiButton>
    <!-- #endregion sm -->
    <!-- #region md -->
    <UiButton animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        MEDIUM
    </UiButton>
    <!-- #endregion md -->
    <!-- #region lg -->
    <UiButton size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        LARGE
    </UiButton>
    <!-- #endregion lg -->
    <!-- #region xl -->
    <UiButton size="xl" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        EXTRA LARGE
    </UiButton>
    <!-- #endregion xl -->
</template>
