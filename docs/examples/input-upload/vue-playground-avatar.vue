<script setup lang="ts">
import { UiInputUploadAvatar, type UiInputUploadAvatarProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputUploadAvatarProps }>();
</script>

<template>
    <UiInputUploadAvatar v-bind="values" />
</template>
