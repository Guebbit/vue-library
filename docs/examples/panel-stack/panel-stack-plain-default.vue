<script setup lang="ts">
import { UiPanelStack, UiPanelStackSlab } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region loose -->
    <UiPanelStack numbered loose :vars="{ 'slab-height': '0px' }">
        <UiPanelStackSlab
            title="Send us the brief"
            text="A page is enough. We answer in two working days."
        />
        <UiPanelStackSlab title="Meet the team" text="One hour, on a call or at your place." />
        <UiPanelStackSlab
            title="Get a fixed price"
            text="In writing, with a date. It does not change."
        />
    </UiPanelStack>
    <!-- #endregion loose -->
</template>
