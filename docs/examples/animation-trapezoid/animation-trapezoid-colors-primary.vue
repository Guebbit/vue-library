<script setup lang="ts">
import { animationTrapezoidHostClass, UiAnimationTrapezoid } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region colors -->
    <div
        :class="animationTrapezoidHostClass({ animate: 'hover', color: 'brand' })"
        style="
            position: relative;
            isolation: isolate;
            display: grid;
            place-items: center;
            width: 150px;
            height: 60px;
            color: rgb(var(--on-main-color, var(--surface, 255 255 255)));
        "
    >
        <UiAnimationTrapezoid />
        <UiAnimationTrapezoid
            variant="outlined"
            :vars="{ 'transform-scale': 1.2, 'main-color': '244 67 54' }"
        />
        <UiAnimationTrapezoid
            variant="outlined"
            :vars="{ 'transform-scale': 1.5, 'main-color': '76 175 80' }"
        />
        <UiAnimationTrapezoid
            variant="outlined"
            :vars="{ 'transform-scale': 1.7, 'main-color': '255 193 7' }"
        />
        Label
    </div>
    <!-- #endregion colors -->
</template>
