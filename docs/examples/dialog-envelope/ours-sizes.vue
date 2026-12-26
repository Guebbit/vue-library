<script setup lang="ts">
import { UiButton, UiDialogEnvelope } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region lg -->
    <div
        style="
            position: relative;
            contain: layout;
            overflow: hidden;
            inline-size: 100%;
            block-size: 34em;
            background: rgb(0 0 0 / 0.5);
        "
    >
        <UiDialogEnvelope non-modal open size="lg" title="Ten years with us"
            ><p>Here is a day off, to spend however you like.</p>
            <template #actions><UiButton>Pick the day</UiButton></template></UiDialogEnvelope
        >
    </div>
    <!-- #endregion lg -->
</template>
