<script setup lang="ts">
import { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region links: an address, a route, a disabled link -->
    <UiPanelBento animate="hover">
        <UiPanelBentoTile
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
            href="#reports"
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Sync"
            title="Always in step"
            text="A change reaches every device in under a second."
            to="/sync"
        >
            <template #media><UiPanelBentoScene kind="orbit" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Rules"
            title="Quiet by default"
            text="You choose what may interrupt you."
            href="#rules"
            disabled
        >
            <template #media><UiPanelBentoScene kind="toggles" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion links -->
    <!-- #region current: the open page -->
    <UiPanelBento animate="active">
        <UiPanelBentoTile
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
            to="/reports"
            current
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Sync"
            title="Always in step"
            text="A change reaches every device in under a second."
            to="/sync"
        >
            <template #media><UiPanelBentoScene kind="orbit" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Rules"
            title="Quiet by default"
            text="You choose what may interrupt you."
            to="/rules"
        >
            <template #media><UiPanelBentoScene kind="toggles" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion current -->
</template>
