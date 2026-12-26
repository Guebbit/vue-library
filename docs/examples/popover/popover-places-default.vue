<script setup lang="ts">
import { UiButton, UiPopover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region below -->
    <UiButton animate="hover" popovertarget="popover-below-plain">Below</UiButton>
    <UiPopover id="popover-below-plain">Its place when you say nothing.</UiPopover>
    <!-- #endregion below -->
    <!-- #region top -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-top-plain">Above</UiButton>
    <UiPopover id="popover-top-plain" placement="top">Over the button.</UiPopover>
    <!-- #endregion top -->
    <!-- #region start -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-start-plain">Start</UiButton>
    <UiPopover id="popover-start-plain" placement="start"
        >On the side where the text starts.</UiPopover
    >
    <!-- #endregion start -->
    <!-- #region end -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-end-plain">End</UiButton>
    <UiPopover id="popover-end-plain" placement="end">On the side where the text ends.</UiPopover>
    <!-- #endregion end -->
    <!-- #region align-start -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-align-start-plain"
        >From its start</UiButton
    >
    <UiPopover id="popover-align-start-plain" align="start"
        >Box and button start on one line.</UiPopover
    >
    <!-- #endregion align-start -->
    <!-- #region align-end -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-align-end-plain"
        >Up to its end</UiButton
    >
    <UiPopover id="popover-align-end-plain" align="end">Box and button end on one line.</UiPopover>
    <!-- #endregion align-end -->
</template>
