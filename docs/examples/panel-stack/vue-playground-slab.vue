<script setup lang="ts">
import { UiPanelStack, UiPanelStackSlab, type UiPanelStackSlabProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelStackSlabProps }>();
</script>

<template>
    <UiPanelStack numbered>
        <UiPanelStackSlab title="Slab before" text="Its own tone." />
        <UiPanelStackSlab v-bind="values" />
        <UiPanelStackSlab title="Slab after" text="Its own tone." />
    </UiPanelStack>
</template>
