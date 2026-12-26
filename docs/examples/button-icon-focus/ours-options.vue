<script setup lang="ts">
import { UiButtonIconFocus } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region xs -->
    <UiButtonIconFocus size="xs" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Extra small
    </UiButtonIconFocus>
    <!-- #endregion xs -->
    <!-- #region xl -->
    <UiButtonIconFocus size="xl" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Extra large
    </UiButtonIconFocus>
    <!-- #endregion xl -->
    <!-- #region circular -->
    <UiButtonIconFocus shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Circular
    </UiButtonIconFocus>
    <!-- #endregion circular -->
    <!-- #region transparent -->
    <UiButtonIconFocus variant="transparent" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Transparent
    </UiButtonIconFocus>
    <!-- #endregion transparent -->
    <!-- #region flat -->
    <UiButtonIconFocus elevation="flat" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Flat
    </UiButtonIconFocus>
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiButtonIconFocus elevation="elevated" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Elevated
    </UiButtonIconFocus>
    <!-- #endregion elevated -->
    <!-- #region chip -->
    <UiButtonIconFocus chip animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Chip
    </UiButtonIconFocus>
    <!-- #endregion chip -->
    <!-- #region always -->
    <UiButtonIconFocus animate="always">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Always
    </UiButtonIconFocus>
    <!-- #endregion always -->
    <!-- #region active -->
    <UiButtonIconFocus animate="active" active>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        Active
    </UiButtonIconFocus>
    <!-- #endregion active -->
</template>
