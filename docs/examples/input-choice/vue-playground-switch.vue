<script setup lang="ts">
import { UiInputChoiceSwitch, type UiInputChoiceSwitchProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputChoiceSwitchProps }>();
</script>

<template>
    <UiInputChoiceSwitch v-bind="values" />
</template>
