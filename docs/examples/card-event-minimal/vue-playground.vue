<script setup lang="ts">
import { UiCardEventMinimal, type UiCardEventMinimalProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardEventMinimalProps }>();
</script>

<template>
    <UiCardEventMinimal v-bind="values" />
</template>
