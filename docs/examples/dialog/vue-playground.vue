<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDialog, type UiDialogProps } from '@guebbit/vue-ui';
defineProps<{ values: UiDialogProps }>();

const opened = ref(false);
</script>

<template>
    <UiButton @click="opened = true">Open the dialog</UiButton>
    <UiDialog v-bind="values" v-model:open="opened">
        Two seats on the night train to Porto, Friday at 22:40.
        <template #actions>
            <UiButton type="submit" variant="tonal">Later</UiButton>
            <UiButton type="submit" value="fine">Fine</UiButton>
        </template>
    </UiDialog>
</template>
