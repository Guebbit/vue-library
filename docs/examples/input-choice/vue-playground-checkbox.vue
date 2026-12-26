<script setup lang="ts">
import { UiInputChoiceCheckbox, type UiInputChoiceCheckboxProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputChoiceCheckboxProps }>();
</script>

<template>
    <UiInputChoiceCheckbox v-bind="values" />
</template>
