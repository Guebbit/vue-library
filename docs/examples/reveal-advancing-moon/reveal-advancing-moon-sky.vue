<script setup lang="ts">
import { revealAdvancingMoonHostClass, UiRevealAdvancingMoon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region moonrise -->
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            height: 320px;
            overflow: hidden;
            border-radius: 12px;
            background: url('/art/reveal-advancing-moon-night.svg') center / cover;
        "
    >
        <UiRevealAdvancingMoon
            :image="{
                src: '/art/reveal-advancing-moon-moon.svg',
                alt: 'The full moon',
                width: 180,
                height: 180
            }"
        />
    </div>
    <!-- #endregion moonrise -->
</template>
