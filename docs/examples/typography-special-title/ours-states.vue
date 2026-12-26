<script setup lang="ts">
import { UiTypographySpecialTitle, UiTypographySpecialTitlePart } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: selected -->
    <UiTypographySpecialTitle :heading-level="3" letters="outlined" animate="active" active>
        Now open
    </UiTypographySpecialTitle>
    <!-- #endregion active -->
    <!-- #region always -->
    <UiTypographySpecialTitle :heading-level="3" animate="always">
        <span>Doors</span>
        <UiTypographySpecialTitlePart when="appear">open</UiTypographySpecialTitlePart>
        at nine
    </UiTypographySpecialTitle>
    <!-- #endregion always -->
</template>
