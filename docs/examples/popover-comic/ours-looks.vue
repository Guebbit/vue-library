<script setup lang="ts">
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region mixed -->
    <div style="display: grid; gap: 24px; justify-items: center">
        <UiPopoverComic in-page placement="top" voice="thought" variant="tonal" color="brand"
            >Did I water the fern?</UiPopoverComic
        >
        <UiPopoverComic
            in-page
            placement="top"
            voice="shout"
            variant="outlined"
            title="Fresh!"
            color="brand"
            >Straight from the oven.</UiPopoverComic
        >
    </div>
    <!-- #endregion mixed -->
    <!-- #region plain: no dots, no shadow -->
    <UiPopoverComic in-page placement="top" color="brand" :vars="{ dots: '0px', shadow: '0px' }"
        >A balloon on smooth paper.</UiPopoverComic
    >
    <!-- #endregion plain -->
    <!-- #region hint: by pointer and focus -->
    <UiButton
        variant="tonal"
        animate="hover"
        popovertarget="popover-comic-hint"
        interestfor="popover-comic-hint"
        aria-describedby="popover-comic-hint"
        >Copy the link</UiButton
    >
    <UiPopoverComic id="popover-comic-hint" tooltip placement="top"
        >It works for seven days</UiPopoverComic
    >
    <!-- #endregion hint -->
</template>
