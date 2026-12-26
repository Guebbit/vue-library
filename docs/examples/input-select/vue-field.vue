<script setup lang="ts">
import { computed, ref } from 'vue';
import {
    UiField,
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiInputSelectTags
} from '@guebbit/vue-ui';

const countries = [
    { value: 'it', label: 'Italy' },
    { value: 'no', label: 'Norway' },
    { value: 'pt', label: 'Portugal' }
];

const seats = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' }
];

const country = ref<string | null>(null);

const visited = ref<string[]>(['no', 'it']);

const seat = ref<string | null>(null);

const guests = ref<string[]>(['Nora']);

const topics = ref<string[]>([]);

const seatError = computed(() => (seat.value === null ? 'Choose one of the two.' : ''));
</script>

<template>
    <!-- #region select -->
    <UiField label="Country" hint="Where the bill goes." required>
        <UiInputSelect
            v-model="country"
            placeholder="Choose a country"
            :options="countries"
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion select -->
    <!-- #region list -->
    <UiField label="Countries" hint="Those you have seen.">
        <UiInputSelectList
            v-model="visited"
            placeholder="Choose some"
            :options="countries"
            multiple
            removable
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion list -->
    <!-- #region error: a list with an error -->
    <UiField label="Seat" hint="We try to keep it." :error="seatError" required>
        <UiInputSelectList
            v-model="seat"
            placeholder="Choose one"
            :options="seats"
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion error -->
    <!-- #region tags -->
    <UiField label="Guests" hint="Press Enter after each name." required>
        <UiInputSelectTags
            v-model="guests"
            placeholder="Add a guest"
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion tags -->
    <!-- #region chips -->
    <UiField label="Send me news from">
        <UiInputSelectChips v-model="topics" :options="countries" />
    </UiField>
    <!-- #endregion chips -->
</template>
