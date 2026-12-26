<script setup lang="ts">
import { UiHighlightRollup, highlightRollupHostClass } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region gloss -->
    <UiHighlightRollup kind="mirror" animate="hover">
        <img
            src="/art/panel-wall-coast.svg"
            alt="A lighthouse at sunset"
            width="300"
            height="225"
            style="display: block; max-width: 100%"
        />
    </UiHighlightRollup>
    <!-- #endregion gloss -->
    <!-- #region strong -->
    <UiHighlightRollup
        kind="mirror"
        animate="hover"
        :vars="{ opacity: 0.5, 'active-opacity': 0.5, 'active-rotation': '-20deg' }"
    >
        <img
            src="/art/card-foil-moth.svg"
            alt="A pale green moth before a full moon"
            width="300"
            height="225"
            style="display: block; max-width: 100%"
        />
    </UiHighlightRollup>
    <!-- #endregion strong -->
    <!-- #region from-a-card -->
    <a
        href="#use"
        :class="highlightRollupHostClass({ kind: 'mirror', animate: 'hover' })"
        style="display: block; border: 1px solid; color: inherit; text-decoration: none"
    >
        <UiHighlightRollup as="span" kind="mirror" style="display: block">
            <img
                src="/art/card-fan-night.svg"
                alt="A town at night"
                width="300"
                height="225"
                style="display: block; max-width: 100%"
            />
        </UiHighlightRollup>
        <span style="display: block; padding: 12px">Hover the text too</span>
    </a>
    <!-- #endregion from-a-card -->
</template>
