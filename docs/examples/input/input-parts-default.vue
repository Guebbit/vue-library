<script setup lang="ts">
import { UiInput } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region prefix -->
    <UiInput
        inputmode="decimal"
        label="Price in euro"
        model-value="48.00"
        :html-size="8"
        variant="outlined"
        animate="hover"
        prefix="€"
    />
    <!-- #endregion prefix -->
    <!-- #region suffix -->
    <UiInput
        label="Weight in kilograms"
        model-value="12.5"
        :html-size="6"
        variant="outlined"
        animate="hover"
        suffix="kg"
    />
    <!-- #endregion suffix -->
    <!-- #region both -->
    <UiInput
        label="Site name, without https and .example.com"
        model-value="harbour"
        :html-size="10"
        variant="tonal"
        animate="hover"
        prefix="https://"
        suffix=".example.com"
    />
    <!-- #endregion both -->
    <!-- #region button -->
    <UiInput
        type="password"
        label="Password"
        model-value="correct horse"
        autocomplete="off"
        variant="outlined"
        animate="hover"
    >
        <template #end>
            <button type="button" aria-pressed="false">Show</button>
        </template>
    </UiInput>
    <!-- #endregion button -->
    <!-- #region icon-button -->
    <UiInput label="Search the trips" model-value="Azores" variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M10.5 4a6.5 6.5 0 0 1 5.2 10.4l4 4-1.4 1.4-4-4A6.5 6.5 0 1 1 10.5 4Zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"
                />
            </svg>
        </template>
        <template #end>
            <button type="button" aria-label="Clear">
                <svg class="input-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="m7.4 6 4.6 4.6L16.6 6 18 7.4 13.4 12l4.6 4.6-1.4 1.4-4.6-4.6L7.4 18 6 16.6l4.6-4.6L6 7.4 7.4 6Z"
                    />
                </svg>
            </button>
        </template>
    </UiInput>
    <!-- #endregion icon-button -->
    <!-- #region stepper -->
    <UiInput
        type="number"
        label="Tickets"
        :model-value="2"
        min="1"
        max="9"
        :html-size="3"
        animate="hover"
    >
        <template #start>
            <button type="button" aria-label="One less">
                <svg class="input-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 11h12v2H6z" />
                </svg>
            </button>
        </template>
        <template #end>
            <button type="button" aria-label="One more">
                <svg class="input-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 6h2v5h5v2h-5v5h-2v-5H6v-2h5z" />
                </svg>
            </button>
        </template>
    </UiInput>
    <!-- #endregion stepper -->
</template>
