<script setup lang="ts">
import { UiButton, UiPopover, type UiPopoverProps } from '@guebbit/vue-ui';
defineProps<{ values: UiPopoverProps }>();
</script>

<template>
    <UiButton popovertarget="popover-playground">Your parcel</UiButton>
    <UiPopover v-bind="values" id="popover-playground">
        <p>Between nine and noon.</p>
        <template #actions>
            <UiButton
                size="sm"
                variant="tonal"
                popovertarget="popover-playground"
                popovertargetaction="hide"
            >
                Close
            </UiButton>
        </template>
    </UiPopover>
</template>
