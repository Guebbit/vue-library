<script setup lang="ts">
import { UiPanelBento, UiPanelBentoTile, type UiPanelBentoTileProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelBentoTileProps }>();
</script>

<template>
    <UiPanelBento animate="active">
        <UiPanelBentoTile v-bind="values" />
        <UiPanelBentoTile title="After" text="It follows the grid." />
        <UiPanelBentoTile title="Last" text="It follows the grid." />
    </UiPanelBento>
</template>
