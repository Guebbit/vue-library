<script setup lang="ts">
import { animationTrapezoidHostClass, UiAnimationTrapezoid } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <div style="position: relative; isolation: isolate; width: 200px; height: 50px">
        <UiAnimationTrapezoid />
    </div>
    <!-- #endregion default -->
    <!-- #region tall -->
    <div
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="position: relative; isolation: isolate; width: 50px; height: 200px"
    >
        <UiAnimationTrapezoid :vars="{ 'active-transform-scale': 1.2 }" />
    </div>
    <!-- #endregion tall -->
    <!-- #region tilt -->
    <div
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="position: relative; isolation: isolate; width: 200px; height: 50px"
    >
        <UiAnimationTrapezoid :vars="{ 'active-transform-rotate': '-2deg' }" />
        <UiAnimationTrapezoid
            variant="outlined"
            :vars="{
                'transform-rotate': '-2deg',
                'active-transform-rotate': '2deg',
                'active-border-size': '4px'
            }"
        />
    </div>
    <!-- #endregion tilt -->
    <!-- #region frame -->
    <div
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="position: relative; isolation: isolate; width: 100px; height: 100px"
    >
        <UiAnimationTrapezoid :vars="{ 'active-transform-scale': 0.8 }" />
        <UiAnimationTrapezoid
            variant="outlined"
            :vars="{
                'transform-scale': 1.2,
                'active-transform-scale': 1.2,
                'active-border-size': '8px'
            }"
        />
    </div>
    <!-- #endregion frame -->
</template>
