<script setup lang="ts">
import { UiHighlightRollup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region closed -->
    <UiHighlightRollup
        kind="doors"
        animate="hover"
        style="
            display: inline-grid;
            place-content: center;
            gap: 40px;
            text-align: center;
            width: 200px;
            height: 200px;
        "
    >
        <strong>Tilts</strong>
        <span>on hover</span>
    </UiHighlightRollup>
    <!-- #endregion closed -->
    <!-- #region open -->
    <UiHighlightRollup
        kind="doors"
        open-on="hover"
        style="
            display: inline-grid;
            place-content: center;
            gap: 40px;
            text-align: center;
            width: 200px;
            height: 200px;
        "
    >
        <strong>Opens</strong>
        <span>on hover</span>
    </UiHighlightRollup>
    <!-- #endregion open -->
    <!-- #region open-vertical -->
    <UiHighlightRollup
        kind="doors"
        vertical
        open-on="hover"
        style="
            display: inline-grid;
            place-content: center;
            gap: 40px;
            text-align: center;
            width: 200px;
            height: 200px;
        "
    >
        <strong>Opens</strong>
        <span>sideways</span>
    </UiHighlightRollup>
    <!-- #endregion open-vertical -->
</template>
