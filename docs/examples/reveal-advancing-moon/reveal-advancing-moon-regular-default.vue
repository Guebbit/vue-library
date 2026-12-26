<script setup lang="ts">
import { revealAdvancingMoonHostClass, UiRevealAdvancingMoon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%"
    >
        <UiRevealAdvancingMoon
            :image="{ src: 'https://placedog.net/200/200', alt: '', width: 200, height: 200 }"
        />
    </div>
    <!-- #endregion default -->
    <!-- #region fast-return -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%"
    >
        <UiRevealAdvancingMoon
            :image="{ src: 'https://placedog.net/200/200', alt: '', width: 200, height: 200 }"
            :vars="{ 'duration-return': '0.2s' }"
        />
    </div>
    <!-- #endregion fast-return -->
    <!-- #region to-left -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%"
    >
        <UiRevealAdvancingMoon
            :image="{ src: 'https://placedog.net/200/200', alt: '', width: 200, height: 200 }"
            :start="{ 'slide-x': '0' }"
            :end="{ 'slide-x': '-60%' }"
        />
    </div>
    <!-- #endregion to-left -->
    <!-- #region from-center -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%"
    >
        <UiRevealAdvancingMoon
            :image="{ src: 'https://placedog.net/200/200', alt: '', width: 200, height: 200 }"
            :start="{ 'slide-x': '0' }"
        />
    </div>
    <!-- #endregion from-center -->
    <!-- #region bigger -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%"
    >
        <UiRevealAdvancingMoon
            :image="{ src: 'https://placedog.net/200/200', alt: '', width: 200, height: 200 }"
            :end="{ scale: 1.5 }"
            :vars="{ duration: '0.25s' }"
        />
    </div>
    <!-- #endregion bigger -->
    <!-- #region link -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%"
    >
        <a href="#use"
            ><UiRevealAdvancingMoon
                :image="{
                    src: 'https://placedog.net/200/200',
                    alt: 'Dog',
                    width: 200,
                    height: 200
                }"
        /></a>
    </div>
    <!-- #endregion link -->
    <!-- #region swap -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="display: flex; justify-content: center; width: 100%"
    >
        <UiRevealAdvancingMoon swap>
            <img alt="" src="https://placedog.net/200/200" width="200" height="200" />
            <img alt="" src="https://placedog.net/300/300" />
        </UiRevealAdvancingMoon>
    </div>
    <!-- #endregion swap -->
</template>
