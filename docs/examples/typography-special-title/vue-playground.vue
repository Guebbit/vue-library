<script setup lang="ts">
import { UiTypographySpecialTitle, type UiTypographySpecialTitleProps } from '@guebbit/vue-ui';

defineProps<{ values: UiTypographySpecialTitleProps }>();
</script>

<template>
    <UiTypographySpecialTitle v-bind="values">
        <a href="#use">Open studio</a>
    </UiTypographySpecialTitle>
</template>
