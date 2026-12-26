<script setup lang="ts">
import { UiProgressionBookFront, type UiProgressionBookFrontProps } from '@guebbit/vue-ui';

defineProps<{ values: UiProgressionBookFrontProps }>();
</script>

<template>
    <UiProgressionBookFront v-bind="values" />
</template>
