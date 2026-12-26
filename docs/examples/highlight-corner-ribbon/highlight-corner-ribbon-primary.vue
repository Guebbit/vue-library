<script setup lang="ts">
import { UiHighlightCornerRibbon } from '@guebbit/vue-ui';
</script>

<template>
    <div class="corner-ribbon-host">
        <UiHighlightCornerRibbon corner="top-left" color="brand">ribbon</UiHighlightCornerRibbon>
        <UiHighlightCornerRibbon corner="top-right" color="brand">ribbon</UiHighlightCornerRibbon>
        <UiHighlightCornerRibbon corner="bottom-left" color="brand">ribbon</UiHighlightCornerRibbon>
        <UiHighlightCornerRibbon corner="bottom-right" color="brand"
            >ribbon</UiHighlightCornerRibbon
        >
    </div>
</template>

<style>
.corner-ribbon-host {
    position: relative;
    width: 100%;
    max-width: 560px;
    height: 330px;
    background: rgb(128 128 128 / 0.2);
}
</style>
