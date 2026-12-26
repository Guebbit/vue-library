<script setup lang="ts">
import { UiPanelWall, type UiPanelWallProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelWallProps }>();
</script>

<template>
    <UiPanelWall v-bind="values" />
</template>
