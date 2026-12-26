<script setup lang="ts">
import { UiButton, UiPopover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiButton variant="tonal" color="brand" animate="hover" popovertarget="popover-outlined-brand"
        >Outlined</UiButton
    >
    <UiPopover id="popover-outlined-brand" title="Room 12" variant="outlined" color="brand"
        >Free from four o'clock, with a screen and six chairs.</UiPopover
    >
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <UiButton variant="tonal" color="brand" animate="hover" popovertarget="popover-tonal-brand"
        >Tonal</UiButton
    >
    <UiPopover id="popover-tonal-brand" title="Room 12" variant="tonal" color="brand"
        >Free from four o'clock, with a screen and six chairs.</UiPopover
    >
    <!-- #endregion tonal -->
    <!-- #region tooltip -->
    <UiButton
        variant="tonal"
        color="brand"
        animate="hover"
        popovertarget="popover-tooltip-brand"
        interestfor="popover-tooltip-brand"
        aria-describedby="popover-tooltip-brand"
        >Copy the link</UiButton
    >
    <UiPopover id="popover-tooltip-brand" tooltip placement="top" color="brand"
        >It works for seven days</UiPopover
    >
    <!-- #endregion tooltip -->
    <!-- #region still -->
    <div style="display: grid; gap: 24px; justify-items: center">
        <UiPopover in-page variant="outlined" placement="end" color="brand">Outlined</UiPopover>
        <UiPopover in-page variant="tonal" placement="start" color="brand">Tonal</UiPopover>
        <UiPopover in-page tooltip placement="top" color="brand">Tooltip</UiPopover>
    </div>
    <!-- #endregion still -->
</template>
