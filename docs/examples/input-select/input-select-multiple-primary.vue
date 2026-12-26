<script setup lang="ts">
import { UiInputSelectList } from '@guebbit/vue-ui';

const toppings = [
    { value: 'basil', label: 'Basil' },
    { value: 'olives', label: 'Black olives' },
    { value: 'capers', label: 'Capers' },
    { value: 'mozzarella', label: 'Buffalo mozzarella' },
    { value: 'rocket', label: 'Rocket' },
    { value: 'anchovies', label: 'Anchovies, sold out', disabled: true }
];

const chosenToppings = ['basil', 'olives', 'mozzarella'];

const stops = [
    {
        label: 'By the sea',
        options: [
            { value: 'lisbon', label: 'Lisbon', note: '2 nights, tram 28 at the door' },
            { value: 'bergen', label: 'Bergen', note: '1 night, the fish market' },
            { value: 'wellington', label: 'Wellington', note: '3 nights, wind included' }
        ]
    },
    {
        label: 'Inland',
        options: [
            { value: 'bologna', label: 'Bologna', note: '1 night, 40 km of arcades' },
            { value: 'porto', label: 'Porto', note: '2 nights, six bridges' }
        ]
    }
];

const chosenStops = ['lisbon', 'wellington'];

const days = [
    { value: '1', label: 'Monday' },
    { value: '2', label: 'Tuesday' },
    { value: '3', label: 'Wednesday' },
    { value: '4', label: 'Thursday' },
    { value: '5', label: 'Friday' }
];

const chosenDays = ['1', '3', '4'];

const ways = [
    { value: 'email', label: 'Email' },
    { value: 'text', label: 'Text message' },
    { value: 'call', label: 'Phone call' }
];

const chosenWays = ['email'];

const seats = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' },
    { value: 'none', label: 'No wish' }
];

const allergies = [
    { value: 'peanuts', label: 'Peanuts' },
    { value: 'shellfish', label: 'Shellfish' },
    { value: 'none', label: 'None of these' }
];
</script>

<template>
    <!-- #region tags -->
    <UiInputSelectList
        :model-value="chosenToppings"
        name="isb-topping"
        label="Toppings"
        :options="toppings"
        multiple
        removable
        variant="outlined"
        animate="hover"
        color="brand"
        style="width: 21em"
    >
        <template #tag="{ option }">{{
            option.value === 'anchovies' ? 'Anchovies' : option.label
        }}</template>
    </UiInputSelectList>
    <!-- #endregion tags -->
    <!-- #region open -->
    <div style="width: 21em; max-width: 100%; min-height: 24em">
        <UiInputSelectList
            :model-value="chosenStops"
            name="isb-stop"
            label="Stops on the way"
            :options="stops"
            multiple
            open
            filterable
            filter-label="Filter the stops"
            variant="tonal"
            animate="hover"
            color="brand"
            style="width: 100%"
        />
    </div>
    <!-- #endregion open -->
    <!-- #region compact -->
    <UiInputSelectList
        :model-value="chosenDays"
        name="isb-day"
        label="Office days"
        :options="days"
        multiple
        compact
        count-text="days chosen"
        variant="outlined"
        animate="hover"
        color="brand"
        style="width: 13em"
    />
    <!-- #endregion compact -->
    <!-- #region popover -->
    <UiInputSelectList
        :model-value="chosenWays"
        name="isb-reach"
        label="Reach me by"
        :options="ways"
        multiple
        popover
        variant="outlined"
        shape="pill"
        animate="hover"
        color="brand"
        style="width: 17em"
    />
    <!-- #endregion popover -->
    <!-- #region one -->
    <UiInputSelectList
        model-value="window"
        name="isb-seat"
        label="Seat"
        :options="seats"
        variant="outlined"
        animate="hover"
        color="brand"
        style="width: 14em"
    />
    <!-- #endregion one -->
    <!-- #region error -->
    <UiInputSelectList
        name="isb-allergy"
        label="Allergies"
        placeholder="Allergies: choose one or more"
        :options="allergies"
        multiple
        status="error"
        variant="outlined"
        animate="hover"
        color="brand"
        style="width: 17em"
    />
    <!-- #endregion error -->
</template>
