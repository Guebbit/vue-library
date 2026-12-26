<script setup lang="ts">
import {
    UiInputChoiceCard,
    UiInputChoiceCheckbox,
    UiInputChoiceRadio,
    UiInputChoiceRadioGroup,
    UiInputChoiceRating,
    UiInputChoiceSegmented,
    UiInputChoiceSwitch
} from '@guebbit/vue-ui';

const units = [
    { value: 'km', label: 'km' },
    { value: 'mi', label: 'mi' }
];

const seats = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle', note: 'More room for your legs.' }
];
</script>

<template>
    <!-- #region error -->
    <div style="display: grid; gap: 12px; justify-items: start">
        <UiInputChoiceCheckbox label="I accept the conditions" status="error" animate="hover" />
        <UiInputChoiceRadio
            name="o-pay"
            value="now"
            label="Pay now"
            status="error"
            animate="hover"
        />
        <UiInputChoiceSwitch label="Share my position" status="error" animate="hover" />
        <UiInputChoiceRadioGroup
            label="Seat"
            :options="seats"
            status="error"
            animate="hover"
            style="display: grid; gap: 4px"
        />
        <UiInputChoiceCard
            label="Insurance"
            note="Say yes or no at the counter."
            status="error"
            animate="hover"
        />
        <UiInputChoiceSegmented label="Units" :options="units" status="error" animate="hover" />
        <UiInputChoiceRating label="Your rating" status="error" animate="hover" />
    </div>
    <!-- #endregion error -->
    <!-- #region success -->
    <div style="display: grid; gap: 12px; justify-items: start">
        <UiInputChoiceRadioGroup
            model-value="window"
            label="Seat"
            :options="seats"
            status="success"
            animate="hover"
            style="display: grid; gap: 4px"
        />
        <UiInputChoiceSegmented
            model-value="km"
            label="Units"
            :options="units"
            status="success"
            animate="hover"
        />
        <UiInputChoiceRating
            :model-value="4"
            label="Your rating"
            status="success"
            animate="hover"
        />
    </div>
    <!-- #endregion success -->
    <!-- #region readonly -->
    <div style="display: grid; gap: 12px; justify-items: start">
        <UiInputChoiceSegmented model-value="km" label="Units" :options="units" readonly />
        <UiInputChoiceRating :model-value="4" label="Average rating" readonly />
    </div>
    <!-- #endregion readonly -->
    <!-- #region sizes -->
    <div style="display: grid; gap: 12px; justify-items: start">
        <UiInputChoiceRating :model-value="3" label="Small rating" size="sm" animate="hover" />
        <UiInputChoiceRating
            :model-value="3"
            label="Extra large rating"
            size="xl"
            animate="hover"
        />
        <UiInputChoiceCard label="Small" meta="€ 4" size="sm" animate="hover" />
        <UiInputChoiceCard label="Large" meta="€ 9" size="lg" animate="hover" />
    </div>
    <!-- #endregion sizes -->
</template>
