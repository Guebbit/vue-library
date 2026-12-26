<script setup lang="ts">
import { UiFixture } from '../../../src/internal/fixture/UiFixture';
</script>

<template>
    <!-- #region xs -->
    <UiFixture size="xs" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        EXTRA SMALL
    </UiFixture>
    <!-- #endregion xs -->
    <!-- #region sm -->
    <UiFixture size="sm" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        SMALL
    </UiFixture>
    <!-- #endregion sm -->
    <!-- #region md -->
    <UiFixture animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        MEDIUM
    </UiFixture>
    <!-- #endregion md -->
    <!-- #region lg -->
    <UiFixture size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        LARGE
    </UiFixture>
    <!-- #endregion lg -->
    <!-- #region xl -->
    <UiFixture size="xl" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        EXTRA LARGE
    </UiFixture>
    <!-- #endregion xl -->
</template>
