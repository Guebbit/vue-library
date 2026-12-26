<script setup lang="ts">
import { UiInputUploadZone, type UiInputUploadZoneProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputUploadZoneProps }>();
</script>

<template>
    <UiInputUploadZone v-bind="values" />
</template>
