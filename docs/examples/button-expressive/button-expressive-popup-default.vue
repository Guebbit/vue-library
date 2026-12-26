<script setup lang="ts">
import { UiButtonExpressive } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region horizontal -->
    <UiButtonExpressive variant="plain" effect="popup-horizontal" animate="hover">
        Horizontal
    </UiButtonExpressive>
    <!-- #endregion horizontal -->
    <!-- #region vertical -->
    <UiButtonExpressive variant="plain" effect="popup-vertical" animate="hover">
        Vertical
    </UiButtonExpressive>
    <!-- #endregion vertical -->
    <!-- #region explosion -->
    <UiButtonExpressive variant="outlined" effect="popup-explosion" animate="hover">
        Explosion
    </UiButtonExpressive>
    <!-- #endregion explosion -->
    <!-- #region fill -->
    <UiButtonExpressive variant="outlined" effect="popup-fill" animate="hover">
        Fill
    </UiButtonExpressive>
    <!-- #endregion fill -->
    <!-- #region fill-rounded -->
    <UiButtonExpressive variant="outlined" shape="rounded" effect="popup-fill" animate="hover">
        Fill Rounded
    </UiButtonExpressive>
    <!-- #endregion fill-rounded -->
    <!-- #region fill-circle -->
    <UiButtonExpressive variant="outlined" shape="circular" effect="popup-fill" animate="hover">
        Fill Circle
    </UiButtonExpressive>
    <!-- #endregion fill-circle -->
    <!-- #region fill-icon -->
    <UiButtonExpressive
        label="Fill icon"
        variant="outlined"
        shape="rounded"
        icon-only
        effect="popup-fill"
        animate="hover"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButtonExpressive>
    <!-- #endregion fill-icon -->
    <!-- #region drop -->
    <UiButtonExpressive variant="outlined" effect="popup-drop" animate="hover">
        Drop
    </UiButtonExpressive>
    <!-- #endregion drop -->
    <!-- #region bounce -->
    <UiButtonExpressive variant="outlined" effect="popup-bounce" animate="hover">
        Bounce
    </UiButtonExpressive>
    <!-- #endregion bounce -->
</template>
