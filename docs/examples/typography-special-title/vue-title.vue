<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiTypographySpecialTitle, UiTypographySpecialTitlePart } from '@guebbit/vue-ui';

const isOpen = ref(false);
</script>

<template>
    <!-- #region sign: a sign that is not read aloud -->
    <UiTypographySpecialTitle :heading-level="3">
        <UiTypographySpecialTitlePart enlarge colored aria-hidden="true">
            />
        </UiTypographySpecialTitlePart>
        <span>Release notes</span>
    </UiTypographySpecialTitle>
    <!-- #endregion sign -->
    <!-- #region engaged: engaged by the app -->
    <UiTypographySpecialTitle :heading-level="3" animate="active" :active="isOpen">
        <span>Doors</span>
        <UiTypographySpecialTitlePart when="appear">open</UiTypographySpecialTitlePart>
        at nine
    </UiTypographySpecialTitle>
    <UiButton :pressed="isOpen" @click="isOpen = !isOpen">Open the doors</UiButton>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <!-- #endregion engaged -->
</template>
