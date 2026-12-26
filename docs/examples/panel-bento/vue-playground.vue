<script setup lang="ts">
import {
    UiPanelBento,
    type UiPanelBentoProps,
    UiPanelBentoScene,
    UiPanelBentoTile
} from '@guebbit/vue-ui';

defineProps<{ values: UiPanelBentoProps }>();
</script>

<template>
    <UiPanelBento v-bind="values">
        <UiPanelBentoTile title="The whole week" href="#reports">
            <template #media>
                <UiPanelBentoScene kind="line" />
            </template>
        </UiPanelBentoTile>
        <UiPanelBentoTile title="Always in step" active>
            <template #media>
                <UiPanelBentoScene kind="orbit" />
            </template>
        </UiPanelBentoTile>
        <UiPanelBentoTile title="In the thread">
            <template #media>
                <UiPanelBentoScene kind="chat" />
            </template>
        </UiPanelBentoTile>
        <UiPanelBentoTile title="Six good months">
            <template #media>
                <UiPanelBentoScene kind="bars" />
            </template>
        </UiPanelBentoTile>
        <UiPanelBentoTile title="Quiet by default" filled>
            <template #media>
                <UiPanelBentoScene kind="toggles" />
            </template>
        </UiPanelBentoTile>
    </UiPanelBento>
</template>
