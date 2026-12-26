<script setup lang="ts">
import { UiField, UiInput, UiInputTextarea } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region horizontal -->
    <UiField
        label="Company"
        hint="As it is written on the invoice."
        layout="horizontal"
        required
        style="width: 34em; max-width: 100%"
    >
        <UiInput model-value="Harbour Studio" variant="outlined" animate="hover" />
    </UiField>
    <!-- #endregion horizontal -->
    <!-- #region horizontal-error -->
    <UiField
        label="VAT number"
        hint="Two letters, then nine digits."
        error="A Portuguese number has nine digits."
        counter="4 / 9"
        layout="horizontal"
        style="width: 34em; max-width: 100%"
    >
        <UiInput model-value="PT 5091" variant="outlined" animate="hover" />
    </UiField>
    <!-- #endregion horizontal-error -->
    <!-- #region floating -->
    <UiField label="City" layout="floating" style="width: 20em; max-width: 100%">
        <UiInput placeholder="Lisbon, Porto, Faro" variant="outlined" animate="hover" />
    </UiField>
    <!-- #endregion floating -->
    <!-- #region floating-filled -->
    <UiField
        label="Street"
        hint="With the number of the house."
        layout="floating"
        style="width: 20em; max-width: 100%"
    >
        <UiInput placeholder=" " model-value="Rua das Flores 28" variant="tonal" animate="hover" />
    </UiField>
    <!-- #endregion floating-filled -->
    <!-- #region floating-textarea -->
    <UiField label="About the trip" layout="floating" style="width: 20em; max-width: 100%">
        <UiInputTextarea
            placeholder="Who travels, and what for"
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion floating-textarea -->
</template>
