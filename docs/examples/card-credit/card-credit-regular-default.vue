<script setup lang="ts">
import { UiCardCredit } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region front -->
    <UiCardCredit holder="owner's name" number="5200828282828210" expiration="10/25" show-number>
        <template #logo>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardCredit>
    <!-- #endregion front -->
    <!-- #region back -->
    <UiCardCredit
        holder="owner's name"
        number="5200828282828210"
        expiration="10/25"
        show-number
        animate="always"
    >
        <template #logo>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardCredit>
    <!-- #endregion back -->
    <!-- #region hover -->
    <UiCardCredit
        holder="owner's name"
        number="5200828282828210"
        expiration="10/25"
        show-number
        animate="hover"
        label="Credit card, turns over"
    >
        <template #logo>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardCredit>
    <!-- #endregion hover -->
    <!-- #region active: flipped -->
    <UiCardCredit
        holder="owner's name"
        number="5200828282828210"
        expiration="10/25"
        show-number
        flipped
    >
        <template #logo>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardCredit>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiCardCredit
        holder="owner's name"
        number="5200828282828210"
        expiration="10/25"
        show-number
        animate="hover"
        disabled
    >
        <template #logo>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardCredit>
    <!-- #endregion disabled -->
    <!-- #region elevated -->
    <UiCardCredit
        holder="owner's name"
        number="5200828282828210"
        expiration="10/25"
        show-number
        elevation="elevated"
    >
        <template #logo>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardCredit>
    <!-- #endregion elevated -->
</template>
