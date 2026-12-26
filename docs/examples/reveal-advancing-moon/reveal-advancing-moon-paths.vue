<script setup lang="ts">
import { revealAdvancingMoonHostClass, UiRevealAdvancingMoon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region from-left -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            :image="{ src: '/art/card-fan-coast.svg', alt: 'A sandy bay', width: 160, height: 120 }"
            :start="{ 'slide-x': '-40%' }"
            :vars="{ duration: '0.2s' }"
        />
    </div>
    <!-- #endregion from-left -->
    <!-- #region from-right -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-fan-field.svg',
                alt: 'Fields at sunset',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '40%' }"
            :vars="{ duration: '0.2s' }"
        />
    </div>
    <!-- #endregion from-right -->
    <!-- #region from-below -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-fan-dune.svg',
                alt: 'Dunes under a pale sun',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '0', 'slide-y': '40%' }"
            :vars="{ duration: '0.2s' }"
        />
    </div>
    <!-- #endregion from-below -->
    <!-- #region in-place -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-fan-lake.svg',
                alt: 'A sailing boat on a lake',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '0' }"
            :vars="{ duration: '0.2s' }"
        />
    </div>
    <!-- #endregion in-place -->
    <!-- #region bigger -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%; overflow: hidden"
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-fan-peak.svg',
                alt: 'A snowy peak at dusk',
                width: 160,
                height: 120
            }"
            :start="{ 'slide-x': '0' }"
            :end="{ scale: 1.25 }"
            :vars="{ duration: '0.2s' }"
        />
    </div>
    <!-- #endregion bigger -->
    <!-- #region swap -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%"
    >
        <UiRevealAdvancingMoon swap :start="{ 'slide-x': '0' }" :vars="{ duration: '0.2s' }">
            <img
                src="/art/panel-strips-noon.svg"
                alt="A lake at noon"
                width="160"
                height="120"
                style="display: block"
            />
            <img src="/art/panel-strips-night.svg" alt="The same lake at night" />
        </UiRevealAdvancingMoon>
    </div>
    <!-- #endregion swap -->
</template>
