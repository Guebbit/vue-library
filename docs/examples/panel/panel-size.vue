<script setup lang="ts">
import { UiPanel } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region image -->
    <UiPanel
        overlay
        size-from-media
        :image="{ src: '/art/panel-wall-field.svg', alt: '' }"
        :vars="{ padding: '24px' }"
    >
        <div>
            <strong style="font-size: 1.5em">As tall as the image</strong><br />
            No height is set.
        </div>
    </UiPanel>
    <!-- #endregion image -->
    <!-- #region iframe -->
    <UiPanel
        overlay
        size-from-media
        :iframe="{ src: '/art/panel-bento-harbour.svg', title: 'A harbour at night' }"
        :vars="{ padding: '24px', 'aspect-ratio': '56.25%' }"
    >
        <div>
            <strong style="font-size: 1.5em">An iframe at 16:9</strong><br />
            It needs the ratio.
        </div>
    </UiPanel>
    <!-- #endregion iframe -->
</template>
