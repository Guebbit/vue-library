<script setup lang="ts">
/** The types of the special title in a template. Compiled by `npm run type-check`, never run. */
import { UiTypographySpecialTitle, UiTypographySpecialTitlePart } from '@guebbit/vue-ui';
</script>

<template>
    <UiTypographySpecialTitle :heading-level="2" letters="outlined" animate="hover">
        <a href="#use">Doors</a>
        <UiTypographySpecialTitlePart when="appear" as="b">open</UiTypographySpecialTitlePart>
        <template #drawing><svg aria-hidden="true" /></template>
    </UiTypographySpecialTitle>

    <!-- @vue-expect-error only the page knows the level -->
    <UiTypographySpecialTitle letters="outlined" />

    <!-- @vue-expect-error a number: `:heading-level="2"` -->
    <UiTypographySpecialTitle heading-level="2" />

    <!-- @vue-expect-error HTML has six levels -->
    <UiTypographySpecialTitle :heading-level="7" />

    <!-- @vue-expect-error it appears or disappears -->
    <UiTypographySpecialTitlePart when="hover" />
</template>
