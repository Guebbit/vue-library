<script setup lang="ts">
import { UiTypographySpecialTitle } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region gradient -->
    <UiTypographySpecialTitle :heading-level="3" letters="gradient">
        Clear skies ahead
    </UiTypographySpecialTitle>
    <!-- #endregion gradient -->
    <!-- #region depth -->
    <UiTypographySpecialTitle :heading-level="3" letters="depth">
        Grand opening
    </UiTypographySpecialTitle>
    <!-- #endregion depth -->
    <!-- #region outlined -->
    <UiTypographySpecialTitle :heading-level="3" letters="outlined" animate="hover">
        <a href="#use">Open studio</a>
    </UiTypographySpecialTitle>
    <!-- #endregion outlined -->
</template>
