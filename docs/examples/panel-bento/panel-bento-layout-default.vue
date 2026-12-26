<script setup lang="ts">
import { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region seven -->
    <UiPanelBento animate="hover">
        <UiPanelBentoTile
            href="#travel"
            overline="Travel"
            title="One plan for the trip"
            text="Tickets, rooms and maps in the same place."
            media-placement="top"
            :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        />
        <UiPanelBentoTile
            href="#export"
            overline="Export"
            title="Your data is yours"
            text="Take everything out as plain files, at any time."
        />
        <UiPanelBentoTile
            href="#keys"
            overline="Shortcuts"
            title="Hands on the keyboard"
            text="Every action has a key. Press ? to see them all."
        />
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
            href="#growth"
            overline="Growth"
            title="Six good months"
            text="Compare any two periods with one click."
        >
            <template #media><UiPanelBentoScene kind="bars" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#reports"
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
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
    </UiPanelBento>
    <!-- #endregion seven -->
    <!-- #region by-hand -->
    <UiPanelBento animate="hover">
        <UiPanelBentoTile
            href="#messages"
            overline="Messages"
            title="Answers stay in the thread"
            text="Ask next to the work, not in another tool."
            span="tall"
            media-placement="top"
        >
            <template #media><UiPanelBentoScene kind="chat" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#reports"
            overline="Reports"
            title="The whole week in one look"
            text="Every number your team follows, drawn again each morning."
            span="wide"
        >
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#export"
            overline="Export"
            title="Your data is yours"
            text="Take everything out as plain files, at any time."
        />
        <UiPanelBentoTile
            href="#growth"
            overline="Growth"
            title="Six good months"
            text="Compare any two periods with one click."
        >
            <template #media><UiPanelBentoScene kind="bars" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            href="#places"
            overline="Offline"
            title="Work from anywhere"
            text="Keep going without a network. It all syncs later."
            span="wide"
            media-placement="top"
            :image="{ src: '/art/panel-bento-dunes.svg', alt: '' }"
        />
        <UiPanelBentoTile
            href="#keys"
            overline="Shortcuts"
            title="Hands on the keyboard"
            text="Every action has a key. Press ? to see them all."
        />
    </UiPanelBento>
    <!-- #endregion by-hand -->
</template>
