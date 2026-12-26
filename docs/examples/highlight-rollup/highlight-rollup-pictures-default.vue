<script setup lang="ts">
import { UiHighlightRollup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region slanted -->
    <UiHighlightRollup href="#use" from="top-left" animate="hover" :vars="{ padding: '12px' }">
        <img
            src="/art/card-fan-field.svg"
            alt=""
            width="220"
            height="165"
            style="display: block; object-fit: cover"
        />
        <b style="display: block; padding-top: 12px; text-align: center">The fields</b>
    </UiHighlightRollup>
    <!-- #endregion slanted -->
    <!-- #region mirror -->
    <UiHighlightRollup href="#use" kind="mirror" animate="hover" style="display: block">
        <img
            src="/art/card-fan-lake.svg"
            alt="A sailing boat on a lake"
            width="244"
            height="220"
            style="display: block; object-fit: cover"
        />
    </UiHighlightRollup>
    <!-- #endregion mirror -->
    <!-- #region doors -->
    <UiHighlightRollup
        kind="doors"
        animate="hover"
        style="
            display: inline-grid;
            place-content: center;
            gap: 48px;
            width: 220px;
            max-width: 100%;
            height: 200px;
            text-align: center;
        "
    >
        <strong>Stage door</strong>
        <span>from 20:30</span>
    </UiHighlightRollup>
    <!-- #endregion doors -->
</template>
