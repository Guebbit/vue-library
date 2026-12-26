<script setup lang="ts">
import { revealAdvancingMoonHostClass, UiRevealAdvancingMoon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region host-always: a container, always -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'always' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-foil-koi.svg',
                alt: 'Two koi in a pond',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '0' }"
        />
    </div>
    <!-- #endregion host-always -->
    <!-- #region own-active: the moon alone, while active -->
    <div style="display: flex; justify-content: center; width: 100%; overflow: hidden">
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-foil-moth.svg',
                alt: 'A pale green moth',
                width: 160,
                height: 120
            }"
            animate="active"
            active
            :start="{ 'slide-x': '0' }"
        />
    </div>
    <!-- #endregion own-active -->
    <!-- #region in-a-button: swap in a button -->
    <button
        type="button"
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="overflow: hidden; padding: 0"
    >
        <UiRevealAdvancingMoon
            as="span"
            swap
            :start="{ 'slide-x': '0' }"
            :vars="{ duration: '0.2s' }"
        >
            <img
                src="/art/panel-strips-noon.svg"
                alt="A lake at noon"
                width="160"
                height="120"
                style="display: block"
            />
            <img src="/art/panel-strips-night.svg" alt="" />
        </UiRevealAdvancingMoon>
    </button>
    <!-- #endregion in-a-button -->
</template>
