<script setup lang="ts">
import { UiButton, UiCardPricing, UiCardPricingGroup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region header -->
    <UiCardPricingGroup>
        <UiCardPricing
            title="Day"
            title-placement="header"
            :price="12"
            currency="EUR"
            period="/ day"
            text="One visit, from ten in the morning."
            :features="['Main hall', 'Audio guide']"
            animate="hover"
        >
            <template #actions><UiButton variant="tonal">Buy a day</UiButton></template>
        </UiCardPricing>
        <UiCardPricing
            featured
            badge="Most popular"
            title="Season"
            title-placement="header"
            :price="39"
            currency="EUR"
            period="/ season"
            text="As often as you like, from May to October."
            :features="['Every hall', 'Audio guide', 'Late evenings']"
            animate="hover"
        >
            <template #actions><UiButton>Join the season</UiButton></template>
        </UiCardPricing>
    </UiCardPricingGroup>
    <!-- #endregion header -->
</template>
