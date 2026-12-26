<script setup lang="ts">
import { revealAdvancingMoonHostClass, UiRevealAdvancingMoon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region link -->
    <UiRevealAdvancingMoon
        href="#use"
        animate="hover"
        :start="{ 'slide-x': '0' }"
        :vars="{ duration: '0.2s' }"
    >
        <img
            src="/art/card-foil-koi.svg"
            alt="Two koi in a pond"
            width="160"
            height="120"
            style="display: block"
        />
    </UiRevealAdvancingMoon>
    <!-- #endregion link -->
    <!-- #region on-active -->
    <div
        :class="[revealAdvancingMoonHostClass({ animate: 'active' }), 'active']"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-foil-moth.svg',
                alt: 'A pale green moth',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '0' }"
        />
    </div>
    <!-- #endregion on-active -->
    <!-- #region always -->
    <div style="display: flex; justify-content: center; width: 100%; overflow: hidden">
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-foil-planet.svg',
                alt: 'A ringed planet',
                width: 160,
                height: 120
            }"
            animate="always"
            :start="{ 'slide-x': '0' }"
        />
    </div>
    <!-- #endregion always -->
    <!-- #region disabled -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-foil-fern.svg',
                alt: 'A green fern',
                width: 160,
                height: 120
            }"
            disabled
            :start="{ 'slide-x': '0' }"
        />
    </div>
    <!-- #endregion disabled -->
</template>
