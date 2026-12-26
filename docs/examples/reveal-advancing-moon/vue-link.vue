<script setup lang="ts">
import { revealAdvancingMoonHostClass, UiRevealAdvancingMoon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region to -->
    <UiRevealAdvancingMoon
        to="/shop"
        :image="{
            src: '/art/card-foil-koi.svg',
            alt: 'Two koi in a pond',
            width: 160,
            height: 120
        }"
        animate="hover"
        :start="{ 'slide-x': '0' }"
        :vars="{ duration: '0.1s' }"
    />
    <div>
        Address: <output aria-label="Address">{{ $route.path }}</output>
    </div>
    <!-- #endregion to -->
    <!-- #region disabled -->
    <UiRevealAdvancingMoon
        to="/shop"
        :image="{
            src: '/art/card-foil-fern.svg',
            alt: 'A green fern',
            width: 160,
            height: 120
        }"
        animate="hover"
        disabled
        :start="{ 'slide-x': '0' }"
        :vars="{ duration: '0.1s' }"
    />
    <!-- #endregion disabled -->
    <!-- #region in-a-container: a link beside the moon -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 24px;
            width: 100%;
            overflow: hidden;
        "
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/card-fan-lake.svg',
                alt: 'A sailing boat on a lake',
                width: 160,
                height: 120
            }"
            :vars="{ duration: '0.1s' }"
        />
        <a href="#use" style="color: inherit">More about the lake</a>
    </div>
    <!-- #endregion in-a-container -->
</template>
