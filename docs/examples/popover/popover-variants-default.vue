<script setup lang="ts">
import { UiButton, UiPopover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-outlined-plain"
        >Outlined</UiButton
    >
    <UiPopover id="popover-outlined-plain" title="Room 12" variant="outlined"
        >Free from four o'clock, with a screen and six chairs.</UiPopover
    >
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-tonal-plain">Tonal</UiButton>
    <UiPopover id="popover-tonal-plain" title="Room 12" variant="tonal"
        >Free from four o'clock, with a screen and six chairs.</UiPopover
    >
    <!-- #endregion tonal -->
    <!-- #region tooltip -->
    <UiButton
        variant="tonal"
        animate="hover"
        popovertarget="popover-tooltip-plain"
        interestfor="popover-tooltip-plain"
        aria-describedby="popover-tooltip-plain"
        >Copy the link</UiButton
    >
    <UiPopover id="popover-tooltip-plain" tooltip placement="top"
        >It works for seven days</UiPopover
    >
    <!-- #endregion tooltip -->
    <!-- #region still -->
    <div style="display: grid; gap: 24px; justify-items: center">
        <UiPopover in-page variant="outlined" placement="end">Outlined</UiPopover>
        <UiPopover in-page variant="tonal" placement="start">Tonal</UiPopover>
        <UiPopover in-page tooltip placement="top">Tooltip</UiPopover>
    </div>
    <!-- #endregion still -->
</template>
