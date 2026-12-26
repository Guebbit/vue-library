<script setup lang="ts">
import { UiButtonNeon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region open -->
    <UiButtonNeon size="lg" glow animate="hover"> Open late </UiButtonNeon>
    <!-- #endregion open -->
    <!-- #region play -->
    <UiButtonNeon size="lg" glow animate="always">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4v16l13-8z" />
            </svg>
        </template>
        Play
    </UiButtonNeon>
    <!-- #endregion play -->
    <!-- #region pill -->
    <UiButtonNeon shape="pill" size="lg" glow animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 2 3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Live
    </UiButtonNeon>
    <!-- #endregion pill -->
</template>
