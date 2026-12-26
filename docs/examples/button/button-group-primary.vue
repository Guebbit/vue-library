<script setup lang="ts">
import { UiButton, UiButtonGroup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonGroup label="View" animate="hover" model-value="week">
        <UiButton color="brand" value="day">DAY</UiButton>
        <UiButton color="brand" value="week">WEEK</UiButton>
        <UiButton color="brand" value="month">MONTH</UiButton>
    </UiButtonGroup>
    <!-- #endregion default -->
    <!-- #region tonal -->
    <UiButtonGroup label="View" variant="tonal" animate="hover" model-value="week">
        <UiButton color="brand" value="day">DAY</UiButton>
        <UiButton color="brand" value="week">WEEK</UiButton>
        <UiButton color="brand" value="month">MONTH</UiButton>
    </UiButtonGroup>
    <!-- #endregion tonal -->
    <!-- #region outlined -->
    <UiButtonGroup label="View" variant="outlined" animate="hover" model-value="week">
        <UiButton color="brand" value="day">DAY</UiButton>
        <UiButton color="brand" value="week">WEEK</UiButton>
        <UiButton color="brand" value="month">MONTH</UiButton>
    </UiButtonGroup>
    <!-- #endregion outlined -->
    <!-- #region icons -->
    <UiButtonGroup label="Alignment" variant="tonal" animate="hover" model-value="left">
        <UiButton icon-only label="Left" color="brand" value="left">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
        </UiButton>
        <UiButton icon-only label="Centre" color="brand" value="centre">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
        </UiButton>
        <UiButton icon-only label="Right" color="brand" value="right">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
        </UiButton>
        <UiButton icon-only label="Justified" color="brand" value="justified">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
        </UiButton>
    </UiButtonGroup>
    <!-- #endregion icons -->
    <!-- #region small -->
    <UiButtonGroup label="Size" variant="tonal" size="sm" animate="hover" model-value="l">
        <UiButton color="brand" value="s">S</UiButton>
        <UiButton color="brand" value="m">M</UiButton>
        <UiButton color="brand" value="l">L</UiButton>
        <UiButton color="brand" value="xl">XL</UiButton>
    </UiButtonGroup>
    <!-- #endregion small -->
</template>
