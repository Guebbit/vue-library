<script setup lang="ts">
import { UiPanel } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default: top -->
    <UiPanel
        overlay
        :image="{ src: '/art/panel-wall-coast.svg', alt: '' }"
        :vars="{ padding: '24px', 'overlay-opacity': 0.5 }"
        style="min-height: 240px"
    >
        <div>
            <strong style="font-size: 1.5em">Top</strong><br />
            Without a word.
        </div>
    </UiPanel>
    <!-- #endregion default -->
    <!-- #region centered-mode: center -->
    <UiPanel
        overlay
        placement="center"
        :image="{ src: '/art/panel-wall-coast.svg', alt: '' }"
        :vars="{ padding: '24px', 'overlay-opacity': 0.5 }"
        style="min-height: 240px"
    >
        <div style="text-align: center">
            <strong style="font-size: 1.5em">Middle</strong><br />
            One word, center.
        </div>
    </UiPanel>
    <!-- #endregion centered-mode -->
    <!-- #region bottom-mode: bottom -->
    <UiPanel
        overlay
        placement="bottom"
        :image="{ src: '/art/panel-wall-coast.svg', alt: '' }"
        :vars="{ padding: '24px', 'overlay-opacity': 0.5 }"
        style="min-height: 240px"
    >
        <div>
            <strong style="font-size: 1.5em">Bottom</strong><br />
            One word, bottom.
        </div>
    </UiPanel>
    <!-- #endregion bottom-mode -->
</template>
