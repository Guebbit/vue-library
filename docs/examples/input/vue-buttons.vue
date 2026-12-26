<script setup lang="ts">
import { ref, useId } from 'vue';
import { UiInput } from '@guebbit/vue-ui';

const password = ref('correct horse');

const isShown = ref(false);

const id = useId();

const trip = ref('Azores');

const clear = (): void => {
    trip.value = '';
    document.querySelector<HTMLElement>(`#${id}`)?.focus();
};

const tickets = ref<number | null>(2);

/** One more or one less, from 1 to 9. */
const step = (by: number): void => {
    tickets.value = Math.min(9, Math.max(1, (tickets.value ?? 0) + by));
};
</script>

<template>
    <!-- #region password -->
    <UiInput
        v-model="password"
        :type="isShown ? 'text' : 'password'"
        label="Password"
        autocomplete="off"
        variant="outlined"
        animate="hover"
    >
        <template #end>
            <button type="button" :aria-pressed="isShown" @click="isShown = !isShown">
                {{ isShown ? 'Hide' : 'Show' }}
            </button>
        </template>
    </UiInput>
    <!-- #endregion password -->
    <!-- #region clear -->
    <UiInput :id="id" v-model="trip" label="Search the trips" variant="tonal" animate="hover">
        <template v-if="trip" #end>
            <button type="button" aria-label="Clear" @click="clear">
                <svg class="input-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="m7.4 6 4.6 4.6L16.6 6 18 7.4 13.4 12l4.6 4.6-1.4 1.4-4.6-4.6L7.4 18 6 16.6l4.6-4.6L6 7.4 7.4 6Z"
                    />
                </svg>
            </button>
        </template>
    </UiInput>
    <!-- #endregion clear -->
    <!-- #region stepper -->
    <UiInput
        v-model="tickets"
        type="number"
        label="Tickets"
        min="1"
        max="9"
        variant="outlined"
        animate="hover"
    >
        <template #start>
            <button
                type="button"
                aria-label="One less"
                :disabled="(tickets ?? 1) <= 1"
                @click="step(-1)"
            >
                <svg class="input-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 11h12v2H6z" />
                </svg>
            </button>
        </template>
        <template #end>
            <button
                type="button"
                aria-label="One more"
                :disabled="(tickets ?? 1) >= 9"
                @click="step(1)"
            >
                <svg class="input-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 6h2v5h5v2h-5v5h-2v-5H6v-2h5z" />
                </svg>
            </button>
        </template>
    </UiInput>
    <!-- #endregion stepper -->
</template>
