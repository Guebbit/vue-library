<script setup lang="ts">
import { UiInput } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region error -->
    <UiInput
        type="email"
        label="Email"
        model-value="ines@example"
        aria-invalid="true"
        variant="outlined"
        animate="hover"
    />
    <!-- #endregion error -->
    <!-- #region error-tonal -->
    <UiInput
        label="Card number"
        model-value="4242 4242 42"
        aria-invalid="true"
        variant="tonal"
        animate="hover"
    />
    <!-- #endregion error-tonal -->
    <!-- #region error-filled -->
    <UiInput label="Postcode" model-value="1000-" status="error" animate="hover" />
    <!-- #endregion error-filled -->
    <!-- #region success -->
    <UiInput
        label="User name"
        model-value="ines.duarte"
        variant="outlined"
        status="success"
        animate="hover"
    />
    <!-- #endregion success -->
    <!-- #region success-underlined -->
    <UiInput
        label="Promo code"
        model-value="SPRING-27"
        variant="underlined"
        status="success"
        animate="hover"
    />
    <!-- #endregion success-underlined -->
    <!-- #region loading -->
    <UiInput
        label="Workspace name"
        model-value="harbour-studio"
        variant="outlined"
        loading
        animate="hover"
    />
    <!-- #endregion loading -->
    <!-- #region readonly -->
    <UiInput label="Booking code" model-value="LIS-48213" readonly variant="outlined" />
    <!-- #endregion readonly -->
    <!-- #region readonly-tonal -->
    <UiInput label="Plan" model-value="Team, yearly" readonly variant="tonal" />
    <!-- #endregion readonly-tonal -->
    <!-- #region disabled -->
    <UiInput label="Invoice number" model-value="2027-0042" variant="outlined" disabled />
    <!-- #endregion disabled -->
</template>
