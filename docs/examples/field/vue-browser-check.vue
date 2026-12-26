<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiField, UiInput } from '@guebbit/vue-ui';

const email = ref('');
</script>

<template>
    <form style="display: grid; gap: 16px; width: 22em; max-width: 100%" @submit.prevent>
        <UiField
            label="Email"
            hint="We send the tickets to this address."
            error="Write an address with an @."
            :invalid="false"
            required
        >
            <UiInput
                v-model="email"
                type="email"
                autocomplete="email"
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <div style="display: flex; gap: 12px; justify-content: flex-end">
            <UiButton type="reset" variant="tonal" animate="hover">Clear</UiButton>
            <UiButton type="submit" animate="hover">Send</UiButton>
        </div>
    </form>
</template>
