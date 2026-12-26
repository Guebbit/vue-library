<script setup lang="ts">
import { UiTypographySpecialTitle } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region gradient -->
    <UiTypographySpecialTitle :heading-level="3" color="brand" letters="gradient">
        Clear skies ahead
    </UiTypographySpecialTitle>
    <!-- #endregion gradient -->
    <!-- #region depth -->
    <UiTypographySpecialTitle :heading-level="3" color="brand" letters="depth">
        Grand opening
    </UiTypographySpecialTitle>
    <!-- #endregion depth -->
    <!-- #region outlined -->
    <UiTypographySpecialTitle :heading-level="3" color="brand" letters="outlined" animate="hover">
        <a href="#use">Open studio</a>
    </UiTypographySpecialTitle>
    <!-- #endregion outlined -->
</template>
