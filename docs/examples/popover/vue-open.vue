<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDialog, UiPopover } from '@guebbit/vue-ui';

const isOpen = ref(false);

const isDialogOpen = ref(false);
</script>

<template>
    <!-- #region bound: v-model -->
    <UiButton animate="hover" popovertarget="popover-bound">Your parcel</UiButton>
    <UiPopover id="popover-bound" v-model:open="isOpen" title="Arrives Thursday">
        Between nine and noon.
        <template #actions>
            <UiButton size="sm" variant="tonal" animate="hover" @click="isOpen = false">
                Done
            </UiButton>
        </template>
    </UiPopover>
    <UiButton variant="tonal" animate="hover" :aria-expanded="isOpen" @click="isOpen = true">
        Show it from here
    </UiButton>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <!-- #endregion bound -->
    <!-- #region manual: stays open -->
    <UiButton variant="tonal" animate="hover" popovertarget="popover-manual">Help</UiButton>
    <UiPopover id="popover-manual" v-model:open="isOpen" popover="manual">
        Only its button closes it.
    </UiPopover>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <!-- #endregion manual -->
    <!-- #region in-dialog: in a dialog -->
    <UiButton variant="tonal" animate="hover" @click="isDialogOpen = true">Your trip</UiButton>
    <UiDialog v-model:open="isDialogOpen" title="Your trip" size="sm">
        <UiButton variant="tonal" animate="hover" popovertarget="popover-in-dialog">
            Which train?
        </UiButton>
        <UiPopover id="popover-in-dialog" v-model:open="isOpen">The one at 22:40.</UiPopover>
    </UiDialog>
    <div>
        Open: <output aria-label="Open">{{ isDialogOpen }}, {{ isOpen }}</output>
    </div>
    <!-- #endregion in-dialog -->
    <!-- #region hint-in-dialog: a tooltip in one -->
    <UiButton variant="tonal" animate="hover" @click="isDialogOpen = true">Your seat</UiButton>
    <UiDialog v-model:open="isDialogOpen" title="Your seat" size="sm">
        <UiButton
            variant="tonal"
            animate="hover"
            interestfor="popover-seat"
            aria-describedby="popover-seat"
        >
            Take the window
        </UiButton>
        <UiPopover id="popover-seat" v-model:open="isOpen" tooltip>It faces the sea</UiPopover>
    </UiDialog>
    <div>
        Open: <output aria-label="Open">{{ isDialogOpen }}, {{ isOpen }}</output>
    </div>
    <!-- #endregion hint-in-dialog -->
</template>
