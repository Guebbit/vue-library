<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiField, UiInputTextarea } from '@guebbit/vue-ui';

const note = ref('');

const error = ref('');

const check = (): void => {
    error.value = note.value.trim() === '' ? 'Write when you arrive.' : '';
};
</script>

<template>
    <form style="display: grid; gap: 16px; width: 22em; max-width: 100%" @submit.prevent="check">
        <UiField
            label="Note for the host"
            hint="Arrival time, allergies, a cot."
            :error="error"
            :counter="`${note.length} / 140`"
        >
            <UiInputTextarea v-model="note" maxlength="140" variant="outlined" animate="hover" />
        </UiField>
        <UiButton type="submit" animate="hover">Check</UiButton>
    </form>
</template>
