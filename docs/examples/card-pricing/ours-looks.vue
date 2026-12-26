<script setup lang="ts">
import { UiButton, UiCardPricing } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiCardPricing
        variant="outlined"
        title="Reader"
        :price="4"
        currency="EUR"
        period="/ month"
        :features="['Every article', 'The weekly letter']"
        animate="hover"
    >
        <template #actions><UiButton variant="tonal">Read on</UiButton></template>
    </UiCardPricing>
    <!-- #endregion outlined -->
    <!-- #region plain -->
    <UiCardPricing
        variant="plain"
        title="Reader"
        :price="4"
        currency="EUR"
        period="/ month"
        :features="['Every article', 'The weekly letter']"
        animate="hover"
    >
        <template #actions><UiButton variant="tonal">Read on</UiButton></template>
    </UiCardPricing>
    <!-- #endregion plain -->
    <!-- #region rounded -->
    <UiCardPricing
        shape="rounded"
        title="Reader"
        :price="4"
        currency="EUR"
        period="/ month"
        :features="['Every article', 'The weekly letter']"
        animate="hover"
    >
        <template #actions><UiButton variant="tonal">Read on</UiButton></template>
    </UiCardPricing>
    <!-- #endregion rounded -->
</template>
