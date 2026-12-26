<script setup lang="ts">
import { revealSlashContainerHostClass, UiRevealSlashContainer } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region host-active: while the container is active -->
    <div
        class="custom-css-container"
        :class="[revealSlashContainerHostClass({ animate: 'active' }), 'active']"
    >
        <UiRevealSlashContainer />
    </div>
    <!-- #endregion host-active -->
    <!-- #region host-always: always -->
    <div class="custom-css-container" :class="revealSlashContainerHostClass({ animate: 'always' })">
        <UiRevealSlashContainer />
    </div>
    <!-- #endregion host-always -->
    <!-- #region own-hover: the slab alone, on hover -->
    <div class="custom-css-container"><UiRevealSlashContainer animate="hover" /></div>
    <!-- #endregion own-hover -->
    <!-- #region own-active: the slab alone, while active -->
    <div class="custom-css-container"><UiRevealSlashContainer animate="active" active /></div>
    <!-- #endregion own-active -->
    <!-- #region own-always: the slab alone, always -->
    <div class="custom-css-container"><UiRevealSlashContainer animate="always" /></div>
    <!-- #endregion own-always -->
    <!-- #region own-disabled: the slab alone, disabled -->
    <div class="custom-css-container"><UiRevealSlashContainer animate="always" disabled /></div>
    <!-- #endregion own-disabled -->
</template>

<style>
.custom-css-container {
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    z-index: 1;
    width: 100%;
    min-height: 260px;
    text-decoration: none;
    background: url('/art/panel-bento-dunes.svg') center / cover no-repeat;
}
</style>
