<script setup lang="ts">
import { UiHighlightCornerRibbon } from '@guebbit/vue-ui';
</script>

<template>
    <div class="corner-ribbon-host corner-ribbon-host-sm">
        <UiHighlightCornerRibbon corner="top-right" size="sm">New</UiHighlightCornerRibbon>
        <UiHighlightCornerRibbon corner="bottom-left" size="sm">Sold out</UiHighlightCornerRibbon>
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

.corner-ribbon-host-sm {
    max-width: 260px;
    height: 150px;
}
</style>
