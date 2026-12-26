<script setup lang="ts">
import { UiTypographySpecialTitle } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region sun -->
    <UiTypographySpecialTitle :heading-level="3" :vars="{ 'padding-block': '1.1em' }">
        Solstice
        <template #drawing>
            <svg style="width: 3em; height: 3em" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="28" />
                <path
                    style="stroke: currentColor; stroke-width: 5; stroke-linecap: round"
                    d="M50 4v10M50 86v10M4 50h10M86 50h10M17.500 17.500l7 7M75.500 75.500l7 7M82.500 17.500l-7 7M24.500 75.500l-7 7"
                />
            </svg>
        </template>
    </UiTypographySpecialTitle>
    <!-- #endregion sun -->
    <!-- #region brush -->
    <UiTypographySpecialTitle :heading-level="3" :vars="{ 'padding-block': '0.4em' }">
        Workshop
        <template #drawing>
            <svg style="width: 5.5em; height: 1.5em" viewBox="0 0 220 60" aria-hidden="true">
                <path
                    d="M6 34C40 14 120 6 212 14c-12 4-20 6-26 9 10 0 20 1 28 4-14 3-24 5-32 9 6 1 12 2 18 5C140 52 60 58 14 50c8-3 16-5 24-6-12-1-22-4-32-10z"
                />
            </svg>
        </template>
    </UiTypographySpecialTitle>
    <!-- #endregion brush -->
    <!-- #region bolt -->
    <UiTypographySpecialTitle :heading-level="3" line :vars="{ 'padding-block': '1.1em' }">
        Live wire
        <template #drawing>
            <svg style="width: 2em; height: 3em" viewBox="0 0 80 120" aria-hidden="true">
                <path d="M50 4L10 68h26l-8 48 42-66H44z" />
            </svg>
        </template>
    </UiTypographySpecialTitle>
    <!-- #endregion bolt -->
</template>
