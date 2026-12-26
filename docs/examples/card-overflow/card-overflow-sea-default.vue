<script setup lang="ts">
import { UiButtonExpressive, UiCardOverflow, UiHighlightLine } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region sea -->
    <UiCardOverflow
        overlay
        :vars="{ 'overlay-opacity': 0.45 }"
        style="margin-block: 110px"
        :background="{ src: '/art/card-diorama-sea-1-water.svg', alt: '' }"
    >
        <template #media>
            <img alt="" src="/art/card-overflow-jellyfish.svg" style="width: 300px" />
        </template>
        <UiHighlightLine
            as="h2"
            class="card-title"
            position="middle"
            animate="always"
            :vars="{ 'active-size': '0.33em', 'main-color-opacity': 0.35 }"
            >Deep Drift</UiHighlightLine
        >
        <p>
            A thousand metres down there is no wind and no morning. Everything that moves here makes
            its own light.
        </p>
        <UiButtonExpressive href="#" variant="outlined" effect="rollup-left" animate="hover"
            >Dive in</UiButtonExpressive
        >
    </UiCardOverflow>
    <!-- #endregion sea -->
</template>
