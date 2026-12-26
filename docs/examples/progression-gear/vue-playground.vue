<script setup lang="ts">
import { UiProgressionGear, type UiProgressionGearProps } from '@guebbit/vue-ui';

defineProps<{ values: UiProgressionGearProps }>();
</script>

<template>
    <UiProgressionGear v-bind="values" />
</template>
