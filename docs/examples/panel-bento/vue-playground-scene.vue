<script setup lang="ts">
import {
    UiPanelBento,
    UiPanelBentoScene,
    type UiPanelBentoSceneProps,
    UiPanelBentoTile
} from '@guebbit/vue-ui';

defineProps<{ values: UiPanelBentoSceneProps }>();
</script>

<template>
    <UiPanelBento animate="hover">
        <UiPanelBentoTile title="Six good months" href="#growth">
            <template #media>
                <UiPanelBentoScene v-bind="values" />
            </template>
        </UiPanelBentoTile>
    </UiPanelBento>
</template>
