<script setup lang="ts">
import { UiPanelWall, UiPanelWallQuote, type UiPanelWallQuoteProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelWallQuoteProps }>();
</script>

<template>
    <UiPanelWall :items="[1]" label="One card" layout="rows">
        <template #item>
            <UiPanelWallQuote v-bind="values" />
        </template>
    </UiPanelWall>
</template>
