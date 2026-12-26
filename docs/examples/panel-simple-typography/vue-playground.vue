<script setup lang="ts">
import { UiPanelSimpleTypography, type UiPanelSimpleTypographyProps } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelSimpleTypographyProps }>();
</script>

<template>
    <UiPanelSimpleTypography v-bind="values" />
</template>
