<script setup lang="ts">
import { UiTypographySpecialTitle } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region image -->
    <UiTypographySpecialTitle
        :heading-level="3"
        src="/art/reveal-advancing-moon-moon.svg"
        :vars="{ 'padding-block': '1.2em', 'image-size': 'auto 3.2em' }"
    >
        Full moon
    </UiTypographySpecialTitle>
    <!-- #endregion image -->
    <!-- #region overlay -->
    <UiTypographySpecialTitle
        :heading-level="3"
        src="/art/panel-strips-golden.svg"
        picture="overlay"
        :vars="{ 'padding-block': '1.2em' }"
    >
        Golden hour
    </UiTypographySpecialTitle>
    <!-- #endregion overlay -->
    <!-- #region clipped -->
    <UiTypographySpecialTitle
        :heading-level="3"
        src="/art/card-fan-coast.svg"
        picture="clipped"
        style="font-size: clamp(2em, 10vw, 3.2em); font-weight: 900"
    >
        Northern coast
    </UiTypographySpecialTitle>
    <!-- #endregion clipped -->
</template>
