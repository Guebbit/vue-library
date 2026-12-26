<script setup lang="ts">
import { UiPanel } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region image -->
    <UiPanel
        overlay
        :image="{ src: '/art/panel-wall-grove.svg', alt: '' }"
        :vars="{ padding: '24px', 'overlay-opacity': 0.6 }"
        style="min-height: 240px"
    >
        <div>
            <strong style="font-size: 1.5em">Image</strong><br />
            Cropped to cover, whatever its shape.
        </div>
    </UiPanel>
    <!-- #endregion image -->
    <!-- #region css-background -->
    <UiPanel
        overlay
        :vars="{
            padding: '24px',
            'overlay-opacity': 0.6,
            'background-image': `url('/art/panel-wall-moon.svg')`
        }"
        style="min-height: 240px"
    >
        <template #media>
            <div></div>
        </template>
        <div>
            <strong style="font-size: 1.5em">CSS background</strong><br />
            Set on the panel.
        </div>
    </UiPanel>
    <!-- #endregion css-background -->
    <!-- #region layers -->
    <UiPanel overlay :vars="{ padding: '24px', 'overlay-opacity': 0.6 }" style="min-height: 240px">
        <template #media>
            <div style="background-image: url('/art/card-diorama-lake-1-sky.svg')"></div>
            <div style="background-image: url('/art/card-diorama-lake-2-peaks.svg')"></div>
            <div style="background-image: url('/art/card-diorama-lake-3-water.svg')"></div>
            <div style="background-image: url('/art/card-diorama-lake-4-shore.svg')"></div>
        </template>
        <div>
            <strong style="font-size: 1.5em">Four layers</strong><br />
            The last one lies in front.
        </div>
    </UiPanel>
    <!-- #endregion layers -->
    <!-- #region video -->
    <UiPanel overlay :vars="{ padding: '24px' }" style="min-height: 240px">
        <template #media>
            <video preload="metadata" playsinline loop autoplay muted>
                <source
                    src="https://assets.guebbit.com/guebbit/video/normal.mp4"
                    type="video/mp4"
                />
            </video>
        </template>
        <div>
            <strong style="font-size: 1.5em">Video</strong><br />
            Muted, so that it may start by itself.
        </div>
    </UiPanel>
    <!-- #endregion video -->
</template>
