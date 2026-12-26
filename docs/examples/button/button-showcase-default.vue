<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region filled -->
    <UiButton animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Send message
    </UiButton>
    <!-- #endregion filled -->
    <!-- #region tonal -->
    <UiButton variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 8V7a5 5 0 0 1 10 0v1h3l1 13H3L4 8zm2 0h6V7a3 3 0 0 0-6 0z" />
            </svg>
        </template>
        Add to bag
    </UiButton>
    <!-- #endregion tonal -->
    <!-- #region outlined -->
    <UiButton variant="outlined" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 3h2v9l3.5-3.5L18 10l-6 6-6-6 1.5-1.5L11 12zM4 19h16v2H4z" />
            </svg>
        </template>
        Download
    </UiButton>
    <!-- #endregion outlined -->
    <!-- #region elevated -->
    <UiButton shape="pill" elevation="elevated" size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4v16l13-8z" />
            </svg>
        </template>
        Play now
    </UiButton>
    <!-- #endregion elevated -->
    <!-- #region icons -->
    <UiButton icon-only label="Add" shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" />
            </svg>
        </template>
    </UiButton>
    <UiButton icon-only label="Save" variant="tonal" shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21 3.5 12.5a5.4 5.4 0 0 1 8.5-6.6 5.4 5.4 0 0 1 8.5 6.6z" />
            </svg>
        </template>
    </UiButton>
    <UiButton icon-only label="Notify me" variant="plain" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 2a7 7 0 0 1 7 7v5l2 4H3l2-4V9a7 7 0 0 1 7-7zM9 19.5h6a3 3 0 0 1-6 0z"
                />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion icons -->
    <!-- #region chips -->
    <UiButton chip variant="tonal" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 3h9l9 9-9 9-9-9zm4.5 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" />
            </svg>
        </template>
        On sale
    </UiButton>
    <UiButton chip variant="tonal" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"
                />
            </svg>
        </template>
        Near me
    </UiButton>
    <UiButton chip variant="tonal" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 2 3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Top rated
    </UiButton>
    <!-- #endregion chips -->
</template>
