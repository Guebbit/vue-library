<script setup lang="ts">
import { UiButton, UiCardPricing } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: selected -->
    <UiCardPricing
        title="Family"
        :price="18"
        currency="EUR"
        period="/ month"
        text="Up to six people."
        animate="active"
        active
    >
        <template #actions><UiButton variant="tonal">Chosen</UiButton></template>
    </UiCardPricing>
    <!-- #endregion active -->
    <!-- #region always -->
    <UiCardPricing
        title="Family"
        :price="18"
        currency="EUR"
        period="/ month"
        text="Up to six people."
        animate="always"
    >
        <template #actions><UiButton variant="tonal">Choose</UiButton></template>
    </UiCardPricing>
    <!-- #endregion always -->
    <!-- #region disabled -->
    <UiCardPricing
        title="Family"
        :price="18"
        currency="EUR"
        period="/ month"
        text="Back in spring."
        animate="hover"
        disabled
    >
        <template #actions><UiButton variant="tonal" disabled>Sold out</UiButton></template>
    </UiCardPricing>
    <!-- #endregion disabled -->
</template>
