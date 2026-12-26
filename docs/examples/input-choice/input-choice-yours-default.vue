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

/** The heart before the choice. */
const EMPTY_HEART =
    "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22%3E%3Cpath d=%22M12 19.5S4.5 14.9 4.5 9.6A4.1 4.1 0 0112 7.3a4.1 4.1 0 017.5 2.3c0 5.3-7.5 9.9-7.5 9.9z%22 stroke=%22black%22 stroke-width=%221.8%22/%3E%3C/svg%3E')";
</script>

<template>
    <!-- #region hearts -->
    <div
        style="
            display: grid;
            gap: 8px;
            justify-items: start;
            --input-choice-main-color: 233 30 99;
            --input-choice-on-main-color: 255 255 255;
            --input-choice-active-mark-icon: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M12 19.5S4.5 14.9 4.5 9.6A4.1 4.1 0 0112 7.3a4.1 4.1 0 017.5 2.3c0 5.3-7.5 9.9-7.5 9.9z%22/%3E%3C/svg%3E');
        "
    >
        <UiInputChoiceRating
            :model-value="3"
            name="y-love"
            label="How was the concert"
            :item-label="(value) => (value === 1 ? '1 heart' : `${value} hearts`)"
            size="lg"
            animate="hover"
            :vars="{ 'mark-icon': EMPTY_HEART }"
        />
        <UiInputChoiceCheckbox
            :model-value="true"
            name="y-fav"
            label="Tell me when they play again"
            animate="hover"
        />
    </div>
    <!-- #endregion hearts -->
    <!-- #region thick -->
    <div style="display: grid; gap: 6px; --input-choice-border-color: 255 152 0">
        <UiInputChoiceCheckbox
            :model-value="['olives']"
            name="y-top"
            value="olives"
            label="Olives"
            size="lg"
            animate="hover"
            :vars="{ 'border-width': '4px' }"
        />
        <UiInputChoiceCheckbox
            :model-value="['olives']"
            name="y-top"
            value="capers"
            label="Capers"
            size="lg"
            animate="hover"
            :vars="{ 'border-width': '4px' }"
        />
        <UiInputChoiceSwitch
            :model-value="true"
            name="y-hot"
            label="Extra hot"
            size="lg"
            animate="hover"
            :vars="{ 'border-width': '4px' }"
        />
    </div>
    <!-- #endregion thick -->
    <!-- #region tonal -->
    <div style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox
            :model-value="['tent']"
            name="y-pack"
            value="tent"
            label="Tent"
            variant="tonal"
            animate="hover"
            :vars="{ 'border-width': '0px' }"
        />
        <UiInputChoiceCheckbox
            :model-value="['tent']"
            name="y-pack"
            value="stove"
            label="Stove"
            variant="tonal"
            animate="hover"
            :vars="{ 'border-width': '0px' }"
        />
        <UiInputChoiceRadio
            model-value="2"
            name="y-nights"
            value="1"
            label="One night"
            variant="tonal"
            animate="hover"
            :vars="{ 'border-width': '0px' }"
        />
        <UiInputChoiceRadio
            model-value="2"
            name="y-nights"
            value="2"
            label="Two nights"
            variant="tonal"
            animate="hover"
            :vars="{ 'border-width': '0px' }"
        />
        <UiInputChoiceSwitch
            name="y-fire"
            label="Campfire"
            variant="tonal"
            animate="hover"
            :vars="{ 'border-width': '0px' }"
        />
    </div>
    <!-- #endregion tonal -->
    <!-- #region pale-mark -->
    <div style="display: grid; gap: 4px; --input-choice-mark-color: 128 128 128 / 0.5">
        <UiInputChoiceCheckbox
            :model-value="['water']"
            name="y-todo"
            value="water"
            label="Water the basil"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="['water']"
            name="y-todo"
            value="bread"
            label="Buy bread"
            animate="hover"
        />
        <UiInputChoiceRadio
            model-value="tomorrow"
            name="y-when"
            value="today"
            label="Today"
            animate="hover"
        />
        <UiInputChoiceRadio
            model-value="tomorrow"
            name="y-when"
            value="tomorrow"
            label="Tomorrow"
            animate="hover"
        />
    </div>
    <!-- #endregion pale-mark -->
    <!-- #region crosses -->
    <div
        role="group"
        aria-label="Leave out"
        style="
            display: grid;
            gap: 4px;
            --input-choice-main-color: 211 47 47;
            --input-choice-on-main-color: 255 255 255;
            --input-choice-mark-icon: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M7.5 7.5l9 9m0-9l-9 9%22 stroke=%22black%22 stroke-width=%223%22 stroke-linecap=%22round%22/%3E%3C/svg%3E');
        "
    >
        <UiInputChoiceCheckbox
            :model-value="['nuts', 'eggs']"
            name="y-no"
            value="nuts"
            label="Nuts"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="['nuts', 'eggs']"
            name="y-no"
            value="milk"
            label="Milk"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="['nuts', 'eggs']"
            name="y-no"
            value="eggs"
            label="Eggs"
            animate="hover"
        />
    </div>
    <!-- #endregion crosses -->
    <!-- #region day-night -->
    <div
        style="
            display: grid;
            gap: 8px;
            --input-choice-mark-color: 255 152 0;
            --input-choice-mark-size: 1;
            --input-choice-mark-icon: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Ccircle cx=%2212%22 cy=%2212%22 r=%223.6%22/%3E%3Cpath d=%22M12 4.6v1.6m0 11.6v1.6M4.6 12h1.6m11.6 0h1.6M6.8 6.8l1.1 1.1m8.2 8.2l1.1 1.1m0-10.4l-1.1 1.1m-8.2 8.2l-1.1 1.1%22 stroke=%22black%22 stroke-width=%222%22 stroke-linecap=%22round%22/%3E%3C/svg%3E');
            --input-choice-active-mark-icon: url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M17.6 13.6a6.2 6.2 0 01-7.2-7.2 6.2 6.2 0 107.2 7.2z%22/%3E%3C/svg%3E');
        "
    >
        <UiInputChoiceSwitch
            name="y-dark"
            label="Dark at night"
            variant="tonal"
            size="xl"
            animate="hover"
        />
        <UiInputChoiceSwitch
            :model-value="true"
            name="y-dim"
            label="Dim the lamps"
            variant="tonal"
            size="xl"
            animate="hover"
        />
    </div>
    <!-- #endregion day-night -->
    <!-- #region outlined -->
    <UiInputChoiceSegmented
        model-value="medium"
        name="y-cup"
        label="Size of the cup"
        :options="[
            { value: 'small', label: 'Small' },
            { value: 'medium', label: 'Medium' },
            { value: 'large', label: 'Large' }
        ]"
        variant="outlined"
        animate="hover"
        :vars="{ 'border-radius': '5em' }"
    />
    <!-- #endregion outlined -->
    <!-- #region edge -->
    <UiInputChoiceRadioGroup
        model-value="day"
        name="y-ticket"
        label="Ticket"
        animate="hover"
        style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(11em, 100%), 1fr));
            gap: 12px;
            width: 26em;
            max-width: 100%;
            --input-choice-border-color: 255 152 0;
        "
    >
        <UiInputChoiceCard
            value="day"
            label="Day pass"
            note="All stages until midnight."
            meta="€ 39"
            :vars="{ 'border-width': '4px' }"
        />
        <UiInputChoiceCard
            value="weekend"
            label="Weekend"
            note="Three days and the camping field."
            meta="€ 89"
            :vars="{ 'border-width': '4px' }"
        />
    </UiInputChoiceRadioGroup>
    <!-- #endregion edge -->
</template>
