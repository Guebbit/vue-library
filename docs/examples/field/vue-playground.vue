<script setup lang="ts">
import { UiField, type UiFieldProps, UiInput } from '@guebbit/vue-ui';

defineProps<{ values: UiFieldProps }>();
</script>

<template>
    <UiField v-bind="values">
        <UiInput variant="outlined" placeholder="name@example.com" />
    </UiField>
</template>
