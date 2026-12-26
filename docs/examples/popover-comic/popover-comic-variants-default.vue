<script setup lang="ts">
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page variant="outlined" placement="top"
            >The paper of the page, and an outline in the role colour.</UiPopoverComic
        >
        <UiButton variant="tonal" animate="hover" popovertarget="popover-comic-outlined-plain"
            >Outlined</UiButton
        >
        <UiPopoverComic id="popover-comic-outlined-plain" variant="outlined"
            >The paper of the page, and an outline in the role colour.</UiPopoverComic
        >
    </div>
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page variant="tonal" placement="top"
            >Pale paper, for a balloon that speaks softly.</UiPopoverComic
        >
        <UiButton variant="tonal" animate="hover" popovertarget="popover-comic-tonal-plain"
            >Tonal</UiButton
        >
        <UiPopoverComic id="popover-comic-tonal-plain" variant="tonal"
            >Pale paper, for a balloon that speaks softly.</UiPopoverComic
        >
    </div>
    <!-- #endregion tonal -->
    <!-- #region tooltip -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page tooltip placement="top">Only a few words</UiPopoverComic>
        <UiButton variant="tonal" animate="hover" popovertarget="popover-comic-tooltip-plain"
            >Tooltip</UiButton
        >
        <UiPopoverComic id="popover-comic-tooltip-plain" tooltip>Only a few words</UiPopoverComic>
    </div>
    <!-- #endregion tooltip -->
</template>
