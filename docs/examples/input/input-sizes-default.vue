<script setup lang="ts">
import { UiInput } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region xs -->
    <UiInput placeholder="Extra small" size="xs" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiInput>
    <!-- #endregion xs -->
    <!-- #region sm -->
    <UiInput placeholder="Small" size="sm" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiInput>
    <!-- #endregion sm -->
    <!-- #region md -->
    <UiInput placeholder="Medium" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiInput>
    <!-- #endregion md -->
    <!-- #region lg -->
    <UiInput placeholder="Large" size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiInput>
    <!-- #endregion lg -->
    <!-- #region xl -->
    <UiInput placeholder="Extra large" size="xl" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiInput>
    <!-- #endregion xl -->
</template>
