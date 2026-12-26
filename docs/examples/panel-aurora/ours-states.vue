<script setup lang="ts">
import { UiButton, UiPanelAurora } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active -->
    <UiPanelAurora
        shape="rounded"
        animate="active"
        active
        title="Moving while it is active"
        :heading-level="2"
        text="Your app sets and takes away the prop."
        pause-label="Pause the moving light"
    />
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiPanelAurora
        shape="rounded"
        animate="always"
        disabled
        title="At rest"
        :heading-level="2"
        text="No motion and no pause control. The link still works."
        pause-label="Pause the moving light"
    >
        <template #actions>
            <UiButton href="#archive" animate="hover">Open the archive</UiButton>
        </template>
    </UiPanelAurora>
    <!-- #endregion disabled -->
</template>
