<script setup lang="ts">
import { UiButtonExpressive } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region solid -->
    <UiButtonExpressive shape="rounded" size="lg" solid push-down animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 4v16l13-8z" />
            </svg>
        </template>
        Play
    </UiButtonExpressive>
    <!-- #endregion solid -->
    <!-- #region popup -->
    <UiButtonExpressive shape="rounded" size="lg" effect="popup-fill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 2a7 7 0 0 1 7 7v5l2 4H3l2-4V9a7 7 0 0 1 7-7zM9 19.5h6a3 3 0 0 1-6 0z"
                />
            </svg>
        </template>
        Follow
    </UiButtonExpressive>
    <!-- #endregion popup -->
    <!-- #region rollup -->
    <UiButtonExpressive size="lg" effect="rollup-top-left" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m13 4.5 7.5 7.5L13 19.5 11.5 18l5-5H4v-2h12.5l-5-5z" />
            </svg>
        </template>
        Explore
    </UiButtonExpressive>
    <!-- #endregion rollup -->
    <!-- #region invert -->
    <UiButtonExpressive size="lg" effect="rollup-left" invert animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 2 3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Join us
    </UiButtonExpressive>
    <!-- #endregion invert -->
</template>
