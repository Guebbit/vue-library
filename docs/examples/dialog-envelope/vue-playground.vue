<script setup lang="ts">
import { ref } from 'vue';
import {
    UiButton,
    UiDialogEnvelope,
    UiDialogEnvelopeOpener,
    type UiDialogEnvelopeProps
} from '@guebbit/vue-ui';
defineProps<{ values: UiDialogEnvelopeProps }>();

const opened = ref(false);
</script>

<template>
    <UiDialogEnvelopeOpener seal="M" @click="opened = true">
        <strong>For Nora</strong> A summer supper
    </UiDialogEnvelopeOpener>
    <UiDialogEnvelope v-bind="values" v-model:open="opened">
        The long table goes back into the garden on Saturday.
        <template #actions>
            <UiButton type="submit" value="yes">I will come</UiButton>
        </template>
    </UiDialogEnvelope>
</template>
