<script setup lang="ts">
import { UiButton, UiCardPricing } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region band: under a band -->
    <UiCardPricing
        badge="Two months free"
        title="Yearly"
        title-placement="header"
        subtitle="Billed once a year"
        :price="120"
        currency="EUR"
        period="/ year"
        text="For a studio that stays."
        :features="['Ten people', 'Shared folders']"
        note="No card needed"
        animate="hover"
    >
        <template #actions><UiButton variant="tonal">Start the year</UiButton></template>
        <template #footer>Prices without tax</template>
    </UiCardPricing>
    <!-- #endregion band -->
    <!-- #region wide: in a wide plan -->
    <UiCardPricing
        layout="wide"
        badge="Until June"
        title="Whole festival"
        subtitle="Four days, every stage"
        :price="180"
        currency="EUR"
        period="per person"
        text="One ribbon for all the concerts, the camp and the morning swims."
        :features="['Every concert', 'A place in the camp']"
        note="No card needed"
        animate="hover"
    >
        <template #actions><UiButton>Get a ribbon</UiButton></template>
        <template #footer>Children under ten come for free</template>
    </UiCardPricing>
    <!-- #endregion wide -->
</template>
