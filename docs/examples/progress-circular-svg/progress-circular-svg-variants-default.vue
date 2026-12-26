<script setup lang="ts">
import { UiProgressCircularSvg } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiProgressCircularSvg :value="60" label="Upload" />
    <!-- #endregion default -->
    <!-- #region empty -->
    <UiProgressCircularSvg :value="0" label="Upload" />
    <!-- #endregion empty -->
    <!-- #region full -->
    <UiProgressCircularSvg :value="100" label="Upload" />
    <!-- #endregion full -->
    <!-- #region image -->
    <UiProgressCircularSvg
        :value="60"
        label="Profile completed"
        :image="{ src: 'https://placedog.net/400/400', alt: '' }"
    />
    <!-- #endregion image -->
    <!-- #region image-overlay -->
    <UiProgressCircularSvg
        :value="60"
        label="Profile completed"
        :image="{ src: 'https://placedog.net/400/400', alt: '' }"
        :vars="{ 'overlay-opacity': 0.7 }"
    />
    <!-- #endregion image-overlay -->
    <!-- #region caption -->
    <UiProgressCircularSvg :value="60" label="Storage used" caption="Used" />
    <!-- #endregion caption -->
    <!-- #region sized -->
    <UiProgressCircularSvg :value="100" label="Upload" :vars="{ size: '6rem' }" />
    <!-- #endregion sized -->
    <!-- #region thick -->
    <UiProgressCircularSvg
        :value="75"
        label="Upload"
        :vars="{ thickness: '6%', 'track-thickness': '8%' }"
    />
    <!-- #endregion thick -->
</template>
