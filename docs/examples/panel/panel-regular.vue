<script setup lang="ts">
import { UiPanel } from '@guebbit/vue-ui';
</script>

<template>
    <UiPanel
        overlay
        placement="center"
        :image="{ src: '/art/panel-strips-dusk.svg', alt: '' }"
        :vars="{ padding: '24px', 'overlay-opacity': 0.45 }"
        style="min-height: 420px"
    >
        <div style="text-align: center">
            <strong style="font-size: 1.5em">The lake at dusk</strong><br />
            A picture, a scrim, and the text on top.
        </div>
    </UiPanel>
</template>
