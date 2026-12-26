<script setup lang="ts">
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page variant="outlined" placement="top" color="brand"
            >The paper of the page, and an outline in the role colour.</UiPopoverComic
        >
        <UiButton
            variant="tonal"
            animate="hover"
            color="brand"
            popovertarget="popover-comic-outlined-brand"
            >Outlined</UiButton
        >
        <UiPopoverComic id="popover-comic-outlined-brand" variant="outlined" color="brand"
            >The paper of the page, and an outline in the role colour.</UiPopoverComic
        >
    </div>
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page variant="tonal" placement="top" color="brand"
            >Pale paper, for a balloon that speaks softly.</UiPopoverComic
        >
        <UiButton
            variant="tonal"
            animate="hover"
            color="brand"
            popovertarget="popover-comic-tonal-brand"
            >Tonal</UiButton
        >
        <UiPopoverComic id="popover-comic-tonal-brand" variant="tonal" color="brand"
            >Pale paper, for a balloon that speaks softly.</UiPopoverComic
        >
    </div>
    <!-- #endregion tonal -->
    <!-- #region tooltip -->
    <div style="display: grid; justify-items: center">
        <UiPopoverComic in-page tooltip placement="top" color="brand"
            >Only a few words</UiPopoverComic
        >
        <UiButton
            variant="tonal"
            animate="hover"
            color="brand"
            popovertarget="popover-comic-tooltip-brand"
            >Tooltip</UiButton
        >
        <UiPopoverComic id="popover-comic-tooltip-brand" tooltip color="brand"
            >Only a few words</UiPopoverComic
        >
    </div>
    <!-- #endregion tooltip -->
</template>
