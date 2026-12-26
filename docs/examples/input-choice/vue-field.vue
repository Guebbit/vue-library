<script setup lang="ts">
import { computed, ref } from 'vue';
import { UiField, UiInputChoiceCheckbox, UiInputChoiceRadioGroup } from '@guebbit/vue-ui';

const meals = [
    { value: 'veg', label: 'Vegetarian' },
    { value: 'fish', label: 'Fish' },
    { value: 'none', label: 'No meal' }
];

const meal = ref<string | null>(null);

const mealThere = ref('veg');

const accepted = ref(false);

const mealError = computed(() => (meal.value === null ? 'Choose one of the three.' : ''));
</script>

<template>
    <!-- #region right -->
    <UiField label="Meal" hint="Served after take-off.">
        <UiInputChoiceRadioGroup
            v-model="mealThere"
            name="f-meal"
            :options="meals"
            animate="hover"
            style="display: grid; gap: 4px"
        />
    </UiField>
    <!-- #endregion right -->
    <!-- #region error -->
    <UiField label="Meal on the way back" hint="Served after take-off." :error="mealError" required>
        <UiInputChoiceRadioGroup
            v-model="meal"
            name="f-back"
            :options="meals"
            animate="hover"
            style="display: grid; gap: 4px"
        />
    </UiField>
    <!-- #endregion error -->
    <!-- #region checkbox -->
    <UiField label="Conditions" hint="You can read them at the counter." required>
        <UiInputChoiceCheckbox v-model="accepted" label="I accept them" animate="hover" />
    </UiField>
    <!-- #endregion checkbox -->
</template>
