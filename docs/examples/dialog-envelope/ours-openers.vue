<script setup lang="ts">
import { UiDialogEnvelopeOpener } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region disabled -->
    <UiDialogEnvelopeOpener seal="M" animate="hover" disabled
        ><strong>For Nora</strong> Not before Saturday</UiDialogEnvelopeOpener
    >
    <!-- #endregion disabled -->
    <!-- #region seal-only: named by label -->
    <UiDialogEnvelopeOpener seal="A" label="Open the letter from Ada" animate="hover" />
    <!-- #endregion seal-only -->
</template>
