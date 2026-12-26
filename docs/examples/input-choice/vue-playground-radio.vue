<script setup lang="ts">
import {
    UiInputChoiceRadio,
    UiInputChoiceRadioGroup,
    type UiInputChoiceRadioProps
} from '@guebbit/vue-ui';

defineProps<{ values: UiInputChoiceRadioProps }>();
</script>

<template>
    <UiInputChoiceRadioGroup
        label="Seat on the night train"
        model-value="window"
        style="display: grid"
    >
        <UiInputChoiceRadio v-bind="values" />
        <UiInputChoiceRadio value="aisle" label="Aisle" />
    </UiInputChoiceRadioGroup>
</template>
