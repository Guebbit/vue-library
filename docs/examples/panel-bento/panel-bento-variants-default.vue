<script setup lang="ts">
import { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region tonal -->
    <UiPanelBento variant="tonal" animate="hover">
        <UiPanelBentoTile
            href="#growth"
            overline="Growth"
            title="Six good months"
            text="Compare any two periods with one click."
        >
            <template #media><UiPanelBentoScene kind="bars" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#rules"
            overline="Rules"
            title="Quiet by default"
            text="You choose what may interrupt you."
            media-placement="top"
        >
            <template #media><UiPanelBentoScene kind="toggles" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#sync"
            overline="Sync"
            title="Always in step"
            text="A change reaches every device in under a second."
            media-placement="top"
        >
            <template #media><UiPanelBentoScene kind="orbit" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion tonal -->
    <!-- #region outlined -->
    <UiPanelBento variant="outlined" animate="hover">
        <UiPanelBentoTile
            href="#messages"
            overline="Messages"
            title="Answers stay in the thread"
            text="Ask next to the work, not in another tool."
        >
            <template #media><UiPanelBentoScene kind="chat" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#sync"
            overline="Sync"
            title="Always in step"
            text="A change reaches every device in under a second."
            media-placement="top"
        >
            <template #media><UiPanelBentoScene kind="orbit" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#reports"
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
            media-placement="top"
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion outlined -->
    <!-- #region filled -->
    <UiPanelBento animate="hover">
        <UiPanelBentoTile
            href="#reports"
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
            filled
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#messages"
            overline="Messages"
            title="Answers stay in the thread"
            text="Ask next to the work, not in another tool."
            media-placement="top"
        >
            <template #media><UiPanelBentoScene kind="chat" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#rules"
            overline="Rules"
            title="Quiet by default"
            text="You choose what may interrupt you."
            media-placement="top"
        >
            <template #media><UiPanelBentoScene kind="toggles" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#growth"
            overline="Growth"
            title="Six good months"
            text="Compare any two periods with one click."
        >
            <template #media><UiPanelBentoScene kind="bars" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion filled -->
</template>
