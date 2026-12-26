<script setup lang="ts">
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region start -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-comic-start"
        >At its start</UiButton
    >
    <UiPopoverComic id="popover-comic-start" placement="start">Mind the step.</UiPopoverComic>
    <!-- #endregion start -->
    <!-- #region end -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-comic-end"
        >At its end</UiButton
    >
    <UiPopoverComic id="popover-comic-end" voice="thought" placement="end"
        >Is it Tuesday?</UiPopoverComic
    >
    <!-- #endregion end -->
    <!-- #region align-start -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-comic-align-start"
        >From its start</UiButton
    >
    <UiPopoverComic id="popover-comic-align-start" align="start"
        >The ferry leaves at ten, from the other pier.</UiPopoverComic
    >
    <!-- #endregion align-start -->
    <!-- #region align-end -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-comic-align-end"
        >Up to its end</UiButton
    >
    <UiPopoverComic id="popover-comic-align-end" align="end"
        >The ferry leaves at ten, from the other pier.</UiPopoverComic
    >
    <!-- #endregion align-end -->
    <!-- #region beside -->
    <div style="display: grid; gap: 24px; justify-items: center">
        <UiPopoverComic in-page placement="end">The kettle is on.</UiPopoverComic>
        <UiPopoverComic in-page placement="start" voice="thought">Tea or coffee?</UiPopoverComic>
        <UiPopoverComic in-page voice="shout">Both!</UiPopoverComic>
    </div>
    <!-- #endregion beside -->
</template>
