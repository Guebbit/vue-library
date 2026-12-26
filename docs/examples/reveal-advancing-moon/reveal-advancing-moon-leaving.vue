<script setup lang="ts">
import { revealAdvancingMoonHostClass, UiRevealAdvancingMoon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region back -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            leaving
            :image="{
                src: '/art/panel-strips-golden.svg',
                alt: 'A lake at sunset',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '0' }"
            :vars="{ duration: '0.2s' }"
        />
    </div>
    <!-- #endregion back -->
    <!-- #region to-left -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            leaving
            :image="{
                src: '/art/panel-strips-dawn.svg',
                alt: 'A lake at dawn',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '-60%' }"
            :vars="{ duration: '0.2s' }"
        />
    </div>
    <!-- #endregion to-left -->
    <!-- #region to-right -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            leaving
            :image="{
                src: '/art/panel-strips-dusk.svg',
                alt: 'A lake at dusk',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '60%' }"
            :vars="{ duration: '0.2s' }"
        />
    </div>
    <!-- #endregion to-right -->
</template>
