<script setup lang="ts">
import { ref } from 'vue';
import {
    UiInputChoiceCard,
    UiInputChoiceRadioGroup,
    UiInputChoiceRating,
    UiInputChoiceSegmented
} from '@guebbit/vue-ui';

const shown = ref(['trains', 'ferries']);
</script>

<template>
    <!-- #region segmented -->
    <UiInputChoiceSegmented
        model-value="week"
        name="cb-view"
        label="Calendar view"
        :options="[
            { value: 'day', label: 'Day' },
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'year', label: 'Year' }
        ]"
        color="brand"
        animate="hover"
    />
    <!-- #endregion segmented -->
    <!-- #region with-icons -->
    <UiInputChoiceSegmented
        model-value="list"
        name="cb-layout"
        label="Layout"
        :options="[
            { value: 'list', label: 'List' },
            { value: 'grid', label: 'Grid' },
            { value: 'map', label: 'Map' }
        ]"
        color="brand"
        animate="hover"
    >
        <template #icon="{ option }">
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <template v-if="option.value === 'list'">
                    <path d="M5 7h14M5 12h14M5 17h14" />
                </template>
                <template v-else-if="option.value === 'grid'">
                    <rect x="5" y="5" width="5.5" height="5.5" rx="1" />
                    <rect x="13.5" y="5" width="5.5" height="5.5" rx="1" />
                    <rect x="5" y="13.5" width="5.5" height="5.5" rx="1" />
                    <rect x="13.5" y="13.5" width="5.5" height="5.5" rx="1" />
                </template>
                <template v-else>
                    <path d="M4 7l5-2 6 2 5-2v12l-5 2-6-2-5 2zM9 5v12M15 7v12" />
                </template>
            </svg>
        </template>
    </UiInputChoiceSegmented>
    <!-- #endregion with-icons -->
    <!-- #region several -->
    <UiInputChoiceSegmented
        v-model="shown"
        name="cb-show"
        label="Show on the map"
        :options="[
            { value: 'trains', label: 'Trains' },
            { value: 'buses', label: 'Buses' },
            { value: 'ferries', label: 'Ferries' }
        ]"
        multiple
        color="brand"
        animate="hover"
    />
    <!-- #endregion several -->
    <!-- #region cards -->
    <UiInputChoiceRadioGroup
        model-value="standard"
        name="cb-delivery"
        label="Delivery"
        color="brand"
        animate="hover"
        style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(13em, 100%), 1fr));
            gap: 12px;
            width: 44em;
            max-width: 100%;
        "
    >
        <UiInputChoiceCard
            value="standard"
            label="Standard"
            note="Three to five working days, to your door."
            meta="Free"
        >
            <template #icon>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                >
                    <path d="M4 8l8-4 8 4v8l-8 4-8-4z" />
                    <path d="M4 8l8 4 8-4M12 12v8" />
                </svg>
            </template>
        </UiInputChoiceCard>
        <UiInputChoiceCard
            value="express"
            label="Express"
            note="Tomorrow before noon, if you order by 6 pm."
            meta="€ 9.00"
        >
            <template #icon>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                >
                    <path d="M13 3L5 14h6l-1 7 8-11h-6z" />
                </svg>
            </template>
        </UiInputChoiceCard>
        <UiInputChoiceCard
            value="pickup"
            label="Pick-up point"
            note="At a shop near you, kept for seven days."
            meta="€ 2.50"
        >
            <template #icon>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                >
                    <path d="M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z" />
                    <circle cx="12" cy="10" r="2.5" />
                </svg>
            </template>
        </UiInputChoiceCard>
    </UiInputChoiceRadioGroup>
    <!-- #endregion cards -->
    <!-- #region extras -->
    <div
        role="group"
        aria-label="Extras"
        style="display: grid; gap: 8px; width: 22em; max-width: 100%"
    >
        <UiInputChoiceCard
            :model-value="['breakfast']"
            name="cb-extra"
            value="breakfast"
            label="Breakfast"
            note="Served from 7 to 10 in the garden room."
            color="brand"
            animate="hover"
        />
        <UiInputChoiceCard
            :model-value="['breakfast']"
            name="cb-extra"
            value="late"
            label="Late check-out"
            note="Keep the room until 3 pm."
            color="brand"
            animate="hover"
        />
    </div>
    <!-- #endregion extras -->
    <!-- #region rating -->
    <UiInputChoiceRating
        :model-value="4"
        name="cb-stars"
        label="Your rating"
        color="brand"
        animate="hover"
    />
    <!-- #endregion rating -->
</template>
