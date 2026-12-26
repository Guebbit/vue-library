<script setup lang="ts">
import { UiProgressionBookSide, type UiProgressionBookSideProps } from '@guebbit/vue-ui';

defineProps<{ values: UiProgressionBookSideProps }>();
</script>

<template>
    <UiProgressionBookSide v-bind="values" />
</template>
