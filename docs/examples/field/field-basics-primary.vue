<script setup lang="ts">
import { UiField, UiInput, UiInputTextarea } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region help -->
    <UiField
        label="Email"
        hint="We send the tickets to this address."
        color="brand"
        style="width: 20em; max-width: 100%"
    >
        <UiInput
            type="email"
            placeholder="name@example.com"
            color="brand"
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion help -->
    <!-- #region required -->
    <UiField label="Name on the ticket" color="brand" required style="width: 20em; max-width: 100%">
        <UiInput model-value="Inês Duarte" color="brand" variant="outlined" animate="hover" />
    </UiField>
    <!-- #endregion required -->
    <!-- #region error -->
    <UiField
        label="Card number"
        hint="The 16 digits on the front."
        error="Six digits are missing."
        color="brand"
        required
        style="width: 20em; max-width: 100%"
    >
        <UiInput
            inputmode="numeric"
            model-value="4242 4242 42"
            color="brand"
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion error -->
    <!-- #region counter -->
    <UiField
        label="Note for the host"
        hint="Arrival time, allergies, a cot."
        counter="46 / 140"
        color="brand"
        style="width: 20em; max-width: 100%"
    >
        <UiInputTextarea
            maxlength="140"
            model-value="We land at 22:40 and reach the house by taxi."
            color="brand"
            variant="tonal"
            animate="hover"
        />
    </UiField>
    <!-- #endregion counter -->
    <!-- #region native -->
    <UiField
        label="A plain native control"
        hint="Field needs nothing of Input."
        color="brand"
        style="width: 20em; max-width: 100%"
    >
        <template #default="{ control }">
            <input v-bind="control" type="text" value="No Input around it" />
        </template>
    </UiField>
    <!-- #endregion native -->
</template>
