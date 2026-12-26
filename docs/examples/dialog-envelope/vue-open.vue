<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDialogEnvelope, UiDialogEnvelopeOpener } from '@guebbit/vue-ui';

const opened = ref(false);

const answer = ref('');
</script>

<template>
    <!-- #region bound: with an answer -->
    <div style="display: grid; gap: 16px; justify-items: center">
        <UiDialogEnvelopeOpener seal="M" animate="hover" @click="opened = true"
            ><strong>For Nora</strong> A summer supper</UiDialogEnvelopeOpener
        >
        <UiDialogEnvelope
            v-model:open="opened"
            title="Supper under the lanterns"
            seal="M"
            closedby="any"
            form-scope="all"
            @close="(value) => (answer = value)"
        >
            <p>The long table goes back into the garden on Saturday.</p>
            <template #actions
                ><UiButton type="submit" variant="tonal" animate="hover" value="no"
                    >Not this time</UiButton
                ><UiButton type="submit" animate="hover" value="yes"
                    >I will be there</UiButton
                ></template
            >
        </UiDialogEnvelope>
        <div>
            Letter:
            <output aria-label="Letter"
                >{{ opened ? 'open' : 'closed' }}{{ answer && `, ${answer}` }}</output
            >
        </div>
    </div>
    <!-- #endregion bound -->
    <!-- #region again: from another button -->
    <div style="display: grid; gap: 16px; justify-items: center">
        <UiDialogEnvelopeOpener seal="M" animate="hover" @click="opened = true"
            ><strong>For Nora</strong> A summer supper</UiDialogEnvelopeOpener
        >
        <UiDialogEnvelope
            v-model:open="opened"
            title="Supper under the lanterns"
            seal="M"
            closedby="any"
            form-scope="all"
            @close="(value) => (answer = value)"
        >
            <p>The long table goes back into the garden on Saturday.</p>
            <template #actions
                ><UiButton type="submit" variant="tonal" animate="hover" value="no"
                    >Not this time</UiButton
                ><UiButton type="submit" animate="hover" value="yes"
                    >I will be there</UiButton
                ></template
            >
        </UiDialogEnvelope>
        <UiButton variant="tonal" animate="hover" @click="opened = true">Read it again</UiButton>
        <div>
            Letter:
            <output aria-label="Letter"
                >{{ opened ? 'open' : 'closed' }}{{ answer && `, ${answer}` }}</output
            >
        </div>
    </div>
    <!-- #endregion again -->
</template>
