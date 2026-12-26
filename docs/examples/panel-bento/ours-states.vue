<script setup lang="ts">
import { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: the second is active -->
    <UiPanelBento animate="active">
        <UiPanelBentoTile
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Sync"
            title="Always in step"
            text="A change reaches every device in under a second."
            active
        >
            <template #media><UiPanelBentoScene kind="orbit" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Growth"
            title="Six good months"
            text="Compare any two periods with one click."
        >
            <template #media><UiPanelBentoScene kind="bars" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion active -->
    <!-- #region always -->
    <UiPanelBento animate="always">
        <UiPanelBentoTile
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Messages"
            title="Answers stay in the thread"
            text="Ask next to the work, not in another tool."
        >
            <template #media><UiPanelBentoScene kind="chat" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Rules"
            title="Quiet by default"
            text="You choose what may interrupt you."
        >
            <template #media><UiPanelBentoScene kind="toggles" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion always -->
    <!-- #region one-tile: only the first plays -->
    <UiPanelBento>
        <UiPanelBentoTile
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
            animate="always"
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Sync"
            title="Always in step"
            text="A change reaches every device in under a second."
        >
            <template #media><UiPanelBentoScene kind="orbit" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Growth"
            title="Six good months"
            text="Compare any two periods with one click."
        >
            <template #media><UiPanelBentoScene kind="bars" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion one-tile -->
    <!-- #region disabled: the first two are disabled -->
    <UiPanelBento animate="hover">
        <UiPanelBentoTile
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
            disabled
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Sync"
            title="Always in step"
            text="A change reaches every device in under a second."
            href="#sync"
            disabled
        >
            <template #media><UiPanelBentoScene kind="orbit" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            overline="Growth"
            title="Six good months"
            text="Compare any two periods with one click."
            href="#growth"
        >
            <template #media><UiPanelBentoScene kind="bars" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
    <!-- #endregion disabled -->
</template>
