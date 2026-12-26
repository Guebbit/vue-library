<script setup lang="ts">
import { UiInputChoiceRadioGroup, type UiInputChoiceRadioGroupProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputChoiceRadioGroupProps }>();
</script>

<template>
    <UiInputChoiceRadioGroup v-bind="values" style="display: grid; gap: 4px" />
</template>
