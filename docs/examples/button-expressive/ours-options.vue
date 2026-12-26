<script setup lang="ts">
import { UiButtonExpressive } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region extra-small -->
    <UiButtonExpressive size="xs" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Extra small
    </UiButtonExpressive>
    <!-- #endregion extra-small -->
    <!-- #region extra-large -->
    <UiButtonExpressive size="xl" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Extra large
    </UiButtonExpressive>
    <!-- #endregion extra-large -->
    <!-- #region pill -->
    <UiButtonExpressive shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Pill
    </UiButtonExpressive>
    <!-- #endregion pill -->
    <!-- #region transparent -->
    <UiButtonExpressive variant="transparent" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Transparent
    </UiButtonExpressive>
    <!-- #endregion transparent -->
    <!-- #region elevated -->
    <UiButtonExpressive elevation="elevated" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Elevated
    </UiButtonExpressive>
    <!-- #endregion elevated -->
    <!-- #region chip -->
    <UiButtonExpressive chip effect="rollup" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Chip
    </UiButtonExpressive>
    <!-- #endregion chip -->
    <!-- #region column -->
    <UiButtonExpressive column effect="rollup" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Column
    </UiButtonExpressive>
    <!-- #endregion column -->
    <!-- #region always -->
    <UiButtonExpressive effect="rollup-left" animate="always">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Always
    </UiButtonExpressive>
    <!-- #endregion always -->
    <!-- #region active -->
    <UiButtonExpressive effect="popup-fill" animate="active" active>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Active
    </UiButtonExpressive>
    <!-- #endregion active -->
    <!-- #region doors-open-active -->
    <UiButtonExpressive variant="outlined" effect="doors" open-on="active" active>
        Doors open, active
    </UiButtonExpressive>
    <!-- #endregion doors-open-active -->
    <!-- #region doors-open-always -->
    <UiButtonExpressive variant="outlined" effect="doors" open-on="always">
        Doors always open
    </UiButtonExpressive>
    <!-- #endregion doors-open-always -->
</template>
