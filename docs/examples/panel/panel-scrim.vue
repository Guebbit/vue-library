<script setup lang="ts">
import { UiPanel } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region panel-overlay: plain -->
    <UiPanel
        overlay
        :image="{ src: '/art/panel-strips-noon.svg', alt: '' }"
        :vars="{ padding: '24px' }"
        style="min-height: 240px"
    >
        <div>
            <strong style="font-size: 1.5em">Plain scrim</strong><br />
            Readable on any picture.
        </div>
    </UiPanel>
    <!-- #endregion panel-overlay -->
    <!-- #region panel-overlay-gradient: gradient -->
    <UiPanel
        overlay="gradient"
        placement="bottom"
        :image="{ src: '/art/panel-strips-noon.svg', alt: '' }"
        :vars="{ padding: '24px' }"
        style="min-height: 240px"
    >
        <div>
            <strong style="font-size: 1.5em">Gradient scrim</strong><br />
            Only the foot goes dark.
        </div>
    </UiPanel>
    <!-- #endregion panel-overlay-gradient -->
    <!-- #region tinted -->
    <UiPanel
        overlay
        :image="{ src: '/art/panel-strips-noon.svg', alt: '' }"
        :vars="{ padding: '24px', 'overlay-color': '0 188 212', 'on-overlay-color': '0 0 0' }"
        style="min-height: 240px"
    >
        <div>
            <strong style="font-size: 1.5em">Tinted scrim</strong><br />
            Two variables, two colours.
        </div>
    </UiPanel>
    <!-- #endregion tinted -->
    <!-- #region own-image -->
    <UiPanel
        overlay
        :image="{ src: '/art/panel-strips-noon.svg', alt: '' }"
        :vars="{
            padding: '24px',
            'overlay-image':
                'linear-gradient(90deg, rgb(74 20 60), rgb(74 20 60 / 0.9) 50%, transparent)',
            'overlay-opacity': 1
        }"
        style="min-height: 240px"
    >
        <div>
            <strong style="font-size: 1.5em">Your own</strong><br />
            Any gradient, in one<br />variable.
        </div>
    </UiPanel>
    <!-- #endregion own-image -->
    <!-- #region no-scrim -->
    <UiPanel
        :image="{ src: '/art/panel-strips-night.svg', alt: '' }"
        :vars="{ padding: '24px' }"
        style="min-height: 240px"
    >
        <div>
            <strong style="font-size: 1.5em">No scrim</strong><br />
            For dark pictures only.
        </div>
    </UiPanel>
    <!-- #endregion no-scrim -->
</template>
