<script setup lang="ts">
import { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile } from '@guebbit/vue-ui';
</script>

<template>
    <UiPanelBento as="ul" animate="hover">
        <UiPanelBentoTile
            as="li"
            overline="Reports"
            text="Every number your team follows, drawn again each morning."
            span="large"
        >
            <template #title><a href="#reports">The whole week in one look</a></template>
            <template #media><UiPanelBentoScene kind="line" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile as="li" overline="Growth" text="Compare any two periods with one click.">
            <template #title><a href="#weeks">Five good weeks</a></template>
            <template #media><UiPanelBentoScene kind="bars" :bars="5" /></template>
        </UiPanelBentoTile>
        <UiPanelBentoTile
            as="li"
            overline="This week"
            text="Compare any two periods with one click."
        >
            <template #title><a href="#days">Seven good days</a></template>
            <template #media><UiPanelBentoScene kind="bars" :bars="7" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
</template>
