<script setup lang="ts">
import { UiButtonExpressive } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonExpressive color="brand" solid push-down animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        DEFAULT
    </UiButtonExpressive>
    <!-- #endregion default -->
    <!-- #region image -->
    <UiButtonExpressive color="brand" solid push-down animate="hover">
        <template #icon>
            <img alt="" src="https://placedog.net/100/100" />
        </template>
        IMAGE
    </UiButtonExpressive>
    <!-- #endregion image -->
    <!-- #region small -->
    <UiButtonExpressive color="brand" size="sm" solid push-down animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        SMALL
    </UiButtonExpressive>
    <!-- #endregion small -->
    <!-- #region rounded -->
    <UiButtonExpressive color="brand" shape="rounded" solid push-down animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        ROUNDED
    </UiButtonExpressive>
    <!-- #endregion rounded -->
    <!-- #region circular -->
    <UiButtonExpressive color="brand" shape="circular" solid push-down animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        CIRCULAR
    </UiButtonExpressive>
    <!-- #endregion circular -->
    <!-- #region outlined -->
    <UiButtonExpressive variant="outlined" color="brand" solid push-down animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        OUTLINED
    </UiButtonExpressive>
    <!-- #endregion outlined -->
    <!-- #region custom -->
    <UiButtonExpressive
        color="brand"
        shape="rounded"
        solid
        push-down
        animate="hover"
        :vars="{ 'border-radius': '28%' }"
        style="min-width: 150px; min-height: 150px"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        CUSTOM
    </UiButtonExpressive>
    <!-- #endregion custom -->
</template>
