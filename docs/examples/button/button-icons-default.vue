<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButton icon-only label="Default" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion default -->
    <!-- #region disabled -->
    <UiButton icon-only label="Disabled" animate="hover" disabled>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion disabled -->
    <!-- #region image -->
    <UiButton icon-only label="Image" animate="hover">
        <template #icon>
            <img alt="" src="https://placedog.net/100/100" />
        </template>
    </UiButton>
    <!-- #endregion image -->
    <!-- #region rounded -->
    <UiButton icon-only label="Rounded" shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion rounded -->
    <!-- #region circular -->
    <UiButton icon-only label="Circular" shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion circular -->
    <!-- #region image-rounded -->
    <UiButton icon-only label="Image rounded" shape="rounded" animate="hover">
        <template #icon>
            <img alt="" src="https://placedog.net/100/100" />
        </template>
    </UiButton>
    <!-- #endregion image-rounded -->
    <!-- #region image-circular -->
    <UiButton icon-only label="Image circular" shape="circular" animate="hover">
        <template #icon>
            <img alt="" src="https://placedog.net/100/100" />
        </template>
    </UiButton>
    <!-- #endregion image-circular -->
    <!-- #region pill -->
    <UiButton icon-only label="Pill" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion pill -->
    <!-- #region flat -->
    <UiButton icon-only label="Flat" elevation="flat" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion flat -->
    <!-- #region plain -->
    <UiButton icon-only label="Plain" variant="plain" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion plain -->
    <!-- #region plain-flat -->
    <UiButton icon-only label="Plain and flat" variant="plain" elevation="flat" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion plain-flat -->
    <!-- #region transparent -->
    <UiButton icon-only label="Transparent" variant="transparent" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion transparent -->
    <!-- #region elevated -->
    <UiButton icon-only label="Elevated" elevation="elevated" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion elevated -->
    <!-- #region outlined -->
    <UiButton icon-only label="Outlined" variant="outlined" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion outlined -->
</template>
