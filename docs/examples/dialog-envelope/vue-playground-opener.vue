<script setup lang="ts">
import { UiDialogEnvelopeOpener, type UiDialogEnvelopeOpenerProps } from '@guebbit/vue-ui';
defineProps<{ values: UiDialogEnvelopeOpenerProps }>();
</script>

<template>
    <UiDialogEnvelopeOpener v-bind="values">
        <strong>For Nora</strong> A summer supper
    </UiDialogEnvelopeOpener>
</template>
