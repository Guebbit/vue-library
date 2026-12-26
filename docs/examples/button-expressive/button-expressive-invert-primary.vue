<script setup lang="ts">
import { UiButtonExpressive } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region rollup -->
    <UiButtonExpressive color="brand" effect="rollup" invert animate="hover">
        Rollup
    </UiButtonExpressive>
    <!-- #endregion rollup -->
    <!-- #region rollup-skew -->
    <UiButtonExpressive color="brand" effect="rollup-top-left" invert animate="hover">
        Slanted rollup
    </UiButtonExpressive>
    <!-- #endregion rollup-skew -->
    <!-- #region popup -->
    <UiButtonExpressive color="brand" effect="popup-horizontal" invert animate="hover">
        Popup
    </UiButtonExpressive>
    <!-- #endregion popup -->
    <!-- #region popup-fill -->
    <UiButtonExpressive color="brand" shape="rounded" effect="popup-fill" invert animate="hover">
        Popup fill
    </UiButtonExpressive>
    <!-- #endregion popup-fill -->
</template>
