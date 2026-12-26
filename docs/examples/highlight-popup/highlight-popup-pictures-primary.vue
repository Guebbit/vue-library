<script setup lang="ts">
import { UiHighlightPopup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region slide -->
    <UiHighlightPopup
        href="#use"
        motion="slide"
        outlined
        color="brand"
        animate="hover"
        :vars="{ padding: '12px' }"
    >
        <img
            src="/art/card-fan-coast.svg"
            alt=""
            width="220"
            height="165"
            style="display: block; object-fit: cover"
        />
        <b style="display: block; padding-top: 12px; text-align: center">The coast</b>
    </UiHighlightPopup>
    <!-- #endregion slide -->
    <!-- #region fill -->
    <UiHighlightPopup
        href="#use"
        motion="fill"
        outlined
        color="brand"
        animate="hover"
        :vars="{ padding: '12px' }"
    >
        <img
            src="/art/card-fan-peak.svg"
            alt=""
            width="220"
            height="165"
            style="display: block; object-fit: cover"
        />
        <b style="display: block; padding-top: 12px; text-align: center">The peaks</b>
    </UiHighlightPopup>
    <!-- #endregion fill -->
    <!-- #region explosion -->
    <UiHighlightPopup
        href="#use"
        motion="explosion"
        outlined
        color="brand"
        animate="hover"
        :vars="{ padding: '12px' }"
    >
        <img
            src="/art/card-fan-dune.svg"
            alt=""
            width="220"
            height="165"
            style="display: block; object-fit: cover"
        />
        <b style="display: block; padding-top: 12px; text-align: center">The dunes</b>
    </UiHighlightPopup>
    <!-- #endregion explosion -->
</template>
