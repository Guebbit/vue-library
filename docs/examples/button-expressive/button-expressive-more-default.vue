<script setup lang="ts">
import { UiButtonExpressive } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region doors -->
    <UiButtonExpressive variant="outlined" effect="doors" animate="hover">
        Doors
    </UiButtonExpressive>
    <!-- #endregion doors -->
    <!-- #region doors-open -->
    <UiButtonExpressive variant="outlined" effect="doors" open-on="hover">
        Doors open
    </UiButtonExpressive>
    <!-- #endregion doors-open -->
    <!-- #region doors-vertical -->
    <UiButtonExpressive variant="outlined" effect="doors-vertical" open-on="hover">
        Doors sideways
    </UiButtonExpressive>
    <!-- #endregion doors-vertical -->
    <!-- #region mirror -->
    <UiButtonExpressive effect="mirror" animate="hover"> Mirror </UiButtonExpressive>
    <!-- #endregion mirror -->
    <!-- #region slide -->
    <UiButtonExpressive variant="outlined" effect="popup-slide" animate="hover">
        Slide
    </UiButtonExpressive>
    <!-- #endregion slide -->
</template>
