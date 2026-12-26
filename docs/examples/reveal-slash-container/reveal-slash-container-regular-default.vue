<script setup lang="ts">
import { revealSlashContainerHostClass, UiRevealSlashContainer } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <div class="custom-css-container" :class="revealSlashContainerHostClass({ animate: 'hover' })">
        <UiRevealSlashContainer />
    </div>
    <!-- #endregion default -->
    <!-- #region inverted: right side -->
    <div class="custom-css-container" :class="revealSlashContainerHostClass({ animate: 'hover' })">
        <UiRevealSlashContainer side="right" />
    </div>
    <!-- #endregion inverted -->
    <!-- #region double -->
    <div class="custom-css-container" :class="revealSlashContainerHostClass({ animate: 'hover' })">
        <UiRevealSlashContainer />
        <UiRevealSlashContainer
            :vars="{
                size: '40%',
                'active-size': '50%',
                'main-color': '255 0 255',
                'main-color-opacity': 0.7
            }"
        />
    </div>
    <!-- #endregion double -->
    <!-- #region content -->
    <a
        href="#with-content"
        class="custom-css-container"
        :class="revealSlashContainerHostClass({ animate: 'hover' })"
    >
        <UiRevealSlashContainer :vars="{ opacity: 0.8 }" />
        <span class="custom-css-content">Read the story</span>
    </a>
    <!-- #endregion content -->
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

.custom-css-content {
    box-sizing: border-box;
    width: 45%;
    padding: 1em;
    font-size: 1.25em;
    font-weight: 700;
    line-height: 1.25;
    overflow-wrap: anywhere;
    color: rgb(var(--on-main-color, var(--surface, 255 255 255)));
}
</style>
