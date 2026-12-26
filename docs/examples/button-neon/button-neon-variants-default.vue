<script setup lang="ts">
import { UiButtonNeon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region sm -->
    <UiButtonNeon size="sm" animate="hover"> Small </UiButtonNeon>
    <!-- #endregion sm -->
    <!-- #region lg -->
    <UiButtonNeon size="lg" animate="hover"> Large </UiButtonNeon>
    <!-- #endregion lg -->
    <!-- #region icon -->
    <UiButtonNeon animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Icon
    </UiButtonNeon>
    <!-- #endregion icon -->
</template>
