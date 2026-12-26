<script setup lang="ts">
import { UiButton, UiPanelAurora } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region drifting -->
    <UiPanelAurora
        shape="rounded"
        color="brand"
        animate="always"
        overline="New in version 4"
        title="Plan the week in one calm place"
        :heading-level="2"
        text="Tasks, notes and the calendar share one page. Nothing to set up: open it and start writing."
        pause-label="Pause the moving light"
    >
        <template #actions>
            <UiButton href="#start" animate="hover">Start free</UiButton>
            <UiButton href="#tour" variant="outlined" animate="hover">Watch the tour</UiButton>
        </template>
    </UiPanelAurora>
    <!-- #endregion drifting -->
    <!-- #region still -->
    <UiPanelAurora
        placement="center"
        shape="rounded"
        color="brand"
        title="Ready when you are"
        :heading-level="2"
        text="Fourteen days free. No card, no call."
    >
        <template #actions>
            <UiButton href="#start" animate="hover">Create an account</UiButton>
        </template>
    </UiPanelAurora>
    <!-- #endregion still -->
    <!-- #region night -->
    <UiPanelAurora
        placement="bottom"
        shape="rounded"
        color="brand"
        animate="hover"
        overline="Live on 3 March"
        title="One night, forty short talks"
        :heading-level="2"
        text="The light moves while the pointer or the keyboard is on the panel."
        pause-label="Pause the moving light"
        :vars="{ 'min-height': '30em' }"
        style="--surface: 12 13 24; --on-surface: 255 255 255"
    >
        <template #actions>
            <UiButton href="#seat" animate="hover">Keep a seat</UiButton>
        </template>
    </UiPanelAurora>
    <!-- #endregion night -->
</template>
