<script setup lang="ts">
import { UiField, UiInput } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region checkboxes -->
    <UiField
        label="Send me"
        hint="At most one letter a week."
        group
        style="width: 20em; max-width: 100%"
    >
        <label><input type="checkbox" name="f-news" checked /> Offers</label>
        <label><input type="checkbox" name="f-news" /> Travel tips</label>
        <label><input type="checkbox" name="f-news" /> Changes to my trips</label>
    </UiField>
    <!-- #endregion checkboxes -->
    <!-- #region radios -->
    <UiField
        label="Seat"
        hint="You can change it until check-in."
        error="Choose one of the three."
        group
        required
        :vars="{ 'group-direction': 'column' }"
        style="width: 20em; max-width: 100%"
    >
        <label><input type="radio" name="f-seat" aria-invalid="true" /> Window</label>
        <label><input type="radio" name="f-seat" aria-invalid="true" /> Aisle</label>
        <label><input type="radio" name="f-seat" aria-invalid="true" /> No wish</label>
    </UiField>
    <!-- #endregion radios -->
    <!-- #region two-controls -->
    <UiField
        label="Travel dates"
        hint="Both days are counted."
        group
        layout="horizontal"
        style="width: 34em; max-width: 100%"
    >
        <UiInput
            type="date"
            label="From"
            model-value="2027-03-14"
            variant="outlined"
            animate="hover"
        />
        <UiInput
            type="date"
            label="To"
            model-value="2027-03-21"
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion two-controls -->
</template>
