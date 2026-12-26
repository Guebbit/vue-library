<script setup lang="ts">
import { UiInputUpload, type UiInputUploadProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputUploadProps }>();
</script>

<template>
    <UiInputUpload v-bind="values" />
</template>
