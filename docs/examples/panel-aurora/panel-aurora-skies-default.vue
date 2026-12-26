<script setup lang="ts">
import { UiButton, UiPanelAurora } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region horizon -->
    <UiPanelAurora
        sky="horizon"
        placement="center"
        shape="rounded"
        animate="always"
        overline="Opens at dawn"
        title="A new day for your data"
        :heading-level="2"
        text="Every report is ready before the first coffee."
        pause-label="Pause the moving light"
    >
        <template #actions>
            <UiButton href="#list" animate="hover">Join the list</UiButton>
        </template>
    </UiPanelAurora>
    <!-- #endregion horizon -->
    <!-- #region curtain -->
    <UiPanelAurora
        sky="curtain"
        placement="bottom"
        shape="rounded"
        animate="always"
        overline="Winter journeys"
        title="Seven nights under the northern light"
        :heading-level="2"
        text="Small groups, warm cabins and a guide who knows where the sky opens."
        pause-label="Pause the moving light"
    >
        <template #actions>
            <UiButton href="#dates" animate="hover">See the dates</UiButton>
            <UiButton href="#route" variant="plain" animate="hover">The route</UiButton>
        </template>
    </UiPanelAurora>
    <!-- #endregion curtain -->
    <!-- #region once -->
    <UiPanelAurora
        sky="horizon"
        placement="center"
        shape="rounded"
        animate="once"
        title="Colours of your own"
        :heading-level="2"
        text="Two variables set this sky. The light comes up once and rests."
        :vars="{ 'main-color': '255 82 120', 'active-main-color': '255 190 60' }"
    />
    <!-- #endregion once -->
</template>
