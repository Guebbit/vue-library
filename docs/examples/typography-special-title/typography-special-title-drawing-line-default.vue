<script setup lang="ts">
import { UiTypographySpecialTitle } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region heartbeat -->
    <UiTypographySpecialTitle
        :heading-level="1"
        line
        :vars="{ 'padding-block': '1.7em' }"
        style="font-size: clamp(2.5em, 12vw, 4em)"
    >
        Heartbeat
        <template #drawing>
            <svg style="height: 4.5em; width: 4.5em" viewBox="0 0 288 164.67" aria-hidden="true">
                <polyline
                    style="
                        stroke: currentColor;
                        fill: none;
                        stroke-width: 14;
                        stroke-miterlimit: 10;
                    "
                    points="0,82.188 54,82.188 108,1.188 152.75,163.063 207.25,19.25 234,82.188 288,82.188"
                />
            </svg>
        </template>
    </UiTypographySpecialTitle>
    <!-- #endregion heartbeat -->
    <!-- #region wave -->
    <UiTypographySpecialTitle
        :heading-level="1"
        line
        :vars="{ 'padding-block': '1.7em' }"
        style="font-size: clamp(2.5em, 12vw, 4em)"
    >
        Wave
        <template #drawing>
            <svg
                style="height: 4.5em; width: 4.5em"
                viewBox="0 281.164 800 37.671"
                aria-hidden="true"
            >
                <path
                    d="M800,281.164c-49.44,25.182-225.332,56.213-440.436,14.134C144.461,253.221,0,318.835,0,318.835h800V281.164z"
                />
            </svg>
        </template>
    </UiTypographySpecialTitle>
    <!-- #endregion wave -->
    <!-- #region gap -->
    <UiTypographySpecialTitle
        :heading-level="1"
        line
        :vars="{ 'padding-block': '1.7em', 'line-gap': '3em', 'background-color-opacity': 0 }"
        style="font-size: clamp(2.5em, 12vw, 4em)"
    >
        Pulse
        <template #drawing>
            <svg style="height: 4.5em; width: 4.5em" viewBox="0 0 288 164.67" aria-hidden="true">
                <polyline
                    style="
                        stroke: currentColor;
                        fill: none;
                        stroke-width: 14;
                        stroke-miterlimit: 10;
                    "
                    points="0,82.188 54,82.188 108,1.188 152.75,163.063 207.25,19.25 234,82.188 288,82.188"
                />
            </svg>
        </template>
    </UiTypographySpecialTitle>
    <!-- #endregion gap -->
</template>
