<script setup lang="ts">
import { animationTrapezoidHostClass, UiAnimationTrapezoid } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region host-active: while the box is active -->
    <div
        :class="[animationTrapezoidHostClass({ animate: 'active' }), 'active']"
        style="position: relative; isolation: isolate; width: 200px; height: 50px"
    >
        <UiAnimationTrapezoid />
    </div>
    <!-- #endregion host-active -->
    <!-- #region host-always: always -->
    <div
        :class="animationTrapezoidHostClass({ animate: 'always' })"
        style="position: relative; isolation: isolate; width: 200px; height: 50px"
    >
        <UiAnimationTrapezoid />
    </div>
    <!-- #endregion host-always -->
    <!-- #region own-hover: the shape alone, on hover -->
    <div style="position: relative; isolation: isolate; width: 200px; height: 50px">
        <UiAnimationTrapezoid animate="hover" />
    </div>
    <!-- #endregion own-hover -->
    <!-- #region own-active: the shape alone, while active -->
    <div style="position: relative; isolation: isolate; width: 200px; height: 50px">
        <UiAnimationTrapezoid animate="active" active />
    </div>
    <!-- #endregion own-active -->
    <!-- #region own-always: the shape alone, always -->
    <div style="position: relative; isolation: isolate; width: 200px; height: 50px">
        <UiAnimationTrapezoid animate="always" />
    </div>
    <!-- #endregion own-always -->
    <!-- #region disabled: the line stays at rest -->
    <div
        :class="animationTrapezoidHostClass({ animate: 'always' })"
        style="position: relative; isolation: isolate; width: 200px; height: 50px"
    >
        <UiAnimationTrapezoid />
        <UiAnimationTrapezoid variant="outlined" disabled :vars="{ 'transform-scale': 1.2 }" />
    </div>
    <!-- #endregion disabled -->
    <!-- #region own-color: a role on the box, another on the line -->
    <div
        :class="animationTrapezoidHostClass({ animate: 'hover', color: 'primary' })"
        style="position: relative; isolation: isolate; width: 200px; height: 50px"
    >
        <UiAnimationTrapezoid />
        <UiAnimationTrapezoid
            variant="outlined"
            color="secondary"
            :vars="{ 'transform-scale': 1.2 }"
        />
    </div>
    <!-- #endregion own-color -->
</template>
