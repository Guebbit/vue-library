<script setup lang="ts">
import { UiText } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region on-hover: hover -->
    <UiText href="#" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
        </template>
        Hover or focus me
    </UiText>
    <!-- #endregion on-hover -->
    <!-- #region on-active: active -->
    <UiText animate="active" active>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
        </template>
        Active
    </UiText>
    <!-- #endregion on-active -->
    <!-- #region always -->
    <UiText animate="always">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
        </template>
        Always engaged
    </UiText>
    <!-- #endregion always -->
    <!-- #region disabled -->
    <UiText href="#" animate="hover" disabled>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
        </template>
        Disabled
    </UiText>
    <!-- #endregion disabled -->
</template>
