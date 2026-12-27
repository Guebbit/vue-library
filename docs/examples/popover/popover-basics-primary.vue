<script setup lang="ts">
import { UiButton, UiPopover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region box -->
    <UiButton color="brand" animate="hover" popovertarget="popover-box-brand">Your parcel</UiButton>
    <UiPopover id="popover-box-brand" title="Arrives Thursday" color="brand">
        <p>Between nine and noon. Somebody must be home to sign for it.</p>
        <template #actions>
            <UiButton
                size="sm"
                variant="transparent"
                popovertarget="popover-box-brand"
                popovertargetaction="hide"
                >Close</UiButton
            >
            <UiButton href="#" size="sm" variant="tonal" animate="hover">Track it</UiButton>
        </template>
    </UiPopover>
    <!-- #endregion box -->
    <!-- #region words -->
    <UiButton variant="tonal" color="brand" animate="hover" popovertarget="popover-words-brand"
        >What is this?</UiButton
    >
    <UiPopover id="popover-words-brand" color="brand">A few words need no parts at all.</UiPopover>
    <!-- #endregion words -->
    <!-- #region long -->
    <UiButton variant="tonal" color="brand" animate="hover" popovertarget="popover-long-brand"
        >What is new</UiButton
    >
    <UiPopover
        id="popover-long-brand"
        title="In version 4"
        color="brand"
        :vars="{ 'max-height': '16em' }"
        :content-attrs="{ tabindex: 0 }"
    >
        <p><strong>Maps.</strong> They work without a network. Load a region at home and walk.</p>
        <p>
            <strong>Tides.</strong> High and low water for four hundred harbours, on the first page.
        </p>
        <p><strong>Dark evenings.</strong> The colours follow the sun of the place you look at.</p>
        <p><strong>Sharing.</strong> One link shows your route to a friend until you arrive.</p>
        <p><strong>Battery.</strong> A day of tracking takes a third of what it took before.</p>
        <template #actions>
            <UiButton
                size="sm"
                variant="tonal"
                animate="hover"
                popovertarget="popover-long-brand"
                popovertargetaction="hide"
                >Good</UiButton
            >
        </template>
    </UiPopover>
    <!-- #endregion long -->
    <!-- #region note -->
    <div style="display: grid; justify-items: center">
        <UiPopover in-page placement="top" title="Always there" color="brand"
            >With no <code>popover</code> attribute it is a note in the page.</UiPopover
        >
        <UiButton variant="tonal" color="brand">Publish</UiButton>
    </div>
    <!-- #endregion note -->
</template>
