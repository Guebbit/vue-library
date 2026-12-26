<script setup lang="ts">
import { UiButton, UiPanelAction } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region hero -->
    <UiPanelAction
        color="brand"
        overlay="gradient"
        placement="bottom"
        title="Sleep on the lake"
        text="Three wooden cabins on the water. The boat leaves at six and comes back at sunrise."
        :image="{ src: '/art/panel-strips-golden.svg', alt: '' }"
        style="min-height: 460px"
    >
        <template #actions>
            <UiButton animate="hover">Reserve</UiButton>
            <UiButton variant="transparent" animate="hover">The route</UiButton>
        </template>
    </UiPanelAction>
    <!-- #endregion hero -->
    <!-- #region banner -->
    <UiPanelAction
        color="brand"
        overlay
        title="The lighthouse is open again"
        text="Climb the 211 steps every weekend until the end of October."
        :image="{ src: '/art/panel-wall-coast.svg', alt: '' }"
    >
        <template #actions>
            <UiButton animate="hover">Tickets</UiButton>
            <UiButton variant="transparent" animate="hover">Opening hours</UiButton>
        </template>
    </UiPanelAction>
    <!-- #endregion banner -->
</template>
