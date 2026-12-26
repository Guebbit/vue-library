<script setup lang="ts">
import { UiTypographySpecialTitle } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region line -->
    <UiTypographySpecialTitle :heading-level="3" line> Programme </UiTypographySpecialTitle>
    <!-- #endregion line -->
    <!-- #region dashed -->
    <UiTypographySpecialTitle
        :heading-level="3"
        line
        :vars="{ 'border-style': 'dashed', 'line-height': '0.08em' }"
    >
        Cut here
    </UiTypographySpecialTitle>
    <!-- #endregion dashed -->
    <!-- #region band -->
    <UiTypographySpecialTitle :heading-level="3" band> Season finale </UiTypographySpecialTitle>
    <!-- #endregion band -->
</template>
