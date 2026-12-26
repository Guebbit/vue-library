<script setup lang="ts">
import { UiTypographySpecialTitle, UiTypographySpecialTitlePart } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region signs -->
    <UiTypographySpecialTitle :heading-level="3">
        <UiTypographySpecialTitlePart enlarge colored>--</UiTypographySpecialTitlePart>
        <span><b>Release</b> notes</span>
        <UiTypographySpecialTitlePart enlarge colored>/></UiTypographySpecialTitlePart>
    </UiTypographySpecialTitle>
    <!-- #endregion signs -->
    <!-- #region highlight -->
    <UiTypographySpecialTitle :heading-level="3">
        <span
            >Autumn
            <UiTypographySpecialTitlePart as="b" highlight>sale</UiTypographySpecialTitlePart></span
        >
    </UiTypographySpecialTitle>
    <!-- #endregion highlight -->
    <!-- #region brackets -->
    <UiTypographySpecialTitle :heading-level="3" animate="hover">
        <UiTypographySpecialTitlePart enlarge colored when="appear">{</UiTypographySpecialTitlePart>
        <a href="#use">Open source</a>
        <UiTypographySpecialTitlePart enlarge colored when="appear">}</UiTypographySpecialTitlePart>
    </UiTypographySpecialTitle>
    <!-- #endregion brackets -->
    <!-- #region appear -->
    <UiTypographySpecialTitle :heading-level="3" animate="hover">
        <a href="#use">Doors</a>
        <UiTypographySpecialTitlePart when="appear">open</UiTypographySpecialTitlePart>
        at nine
    </UiTypographySpecialTitle>
    <!-- #endregion appear -->
    <!-- #region disappear -->
    <UiTypographySpecialTitle :heading-level="3" animate="hover">
        <a href="#use">Nothing</a>
        <UiTypographySpecialTitlePart when="disappear">more</UiTypographySpecialTitlePart>
        to add
    </UiTypographySpecialTitle>
    <!-- #endregion disappear -->
    <!-- #region shadow -->
    <UiTypographySpecialTitle :heading-level="3" letters="shadow">
        Above the page
    </UiTypographySpecialTitle>
    <!-- #endregion shadow -->
</template>
