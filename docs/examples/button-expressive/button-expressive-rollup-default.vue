<script setup lang="ts">
import { UiButtonExpressive } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region down-to-up: rollup -->
    <UiButtonExpressive elevation="flat" effect="rollup" animate="hover">
        Default, down to up
    </UiButtonExpressive>
    <!-- #endregion down-to-up -->
    <!-- #region right-to-left: rollup-right -->
    <UiButtonExpressive effect="rollup-right" animate="hover"> Right to left </UiButtonExpressive>
    <!-- #endregion right-to-left -->
    <!-- #region up-to-down: rollup-top -->
    <UiButtonExpressive variant="outlined" effect="rollup-top" animate="hover">
        Up to down
    </UiButtonExpressive>
    <!-- #endregion up-to-down -->
    <!-- #region left-to-right: rollup-left -->
    <UiButtonExpressive variant="outlined" effect="rollup-left" animate="hover">
        Left to right
    </UiButtonExpressive>
    <!-- #endregion left-to-right -->
    <!-- #region skew-left-to-right: rollup-top-left -->
    <UiButtonExpressive variant="outlined" effect="rollup-top-left" animate="hover">
        Skew left to right
    </UiButtonExpressive>
    <!-- #endregion skew-left-to-right -->
    <!-- #region skew-right-to-left: rollup-bottom-right -->
    <UiButtonExpressive variant="outlined" effect="rollup-bottom-right" animate="hover">
        Skew right to left
    </UiButtonExpressive>
    <!-- #endregion skew-right-to-left -->
</template>
