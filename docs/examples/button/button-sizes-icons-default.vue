<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region xs -->
    <UiButton icon-only label="Extra small" size="xs" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion xs -->
    <!-- #region sm -->
    <UiButton icon-only label="Small" size="sm" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion sm -->
    <!-- #region md -->
    <UiButton icon-only label="Medium" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion md -->
    <!-- #region lg -->
    <UiButton icon-only label="Large" size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion lg -->
    <!-- #region xl -->
    <UiButton icon-only label="Extra large" size="xl" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion xl -->
</template>
