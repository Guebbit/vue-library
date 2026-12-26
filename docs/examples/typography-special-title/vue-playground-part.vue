<script setup lang="ts">
import {
    UiTypographySpecialTitle,
    UiTypographySpecialTitlePart,
    type UiTypographySpecialTitlePartProps
} from '@guebbit/vue-ui';

defineProps<{ values: UiTypographySpecialTitlePartProps }>();
</script>

<template>
    <UiTypographySpecialTitle :heading-level="3" animate="hover">
        <a href="#use">Doors</a>
        <UiTypographySpecialTitlePart v-bind="values"> open </UiTypographySpecialTitlePart>
        at nine
    </UiTypographySpecialTitle>
</template>
