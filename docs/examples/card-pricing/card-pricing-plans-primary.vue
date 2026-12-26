<script setup lang="ts">
import { UiButton, UiCardPricing, UiCardPricingGroup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region plans -->
    <UiCardPricingGroup>
        <UiCardPricing
            title="Starter"
            :price="0"
            currency="EUR"
            text="For a first project, free for as long as you like."
            :features="['One project', 'Three people', '30 days of history']"
            color="brand"
            animate="hover"
        >
            <template #actions><UiButton variant="tonal">Start free</UiButton></template>
        </UiCardPricing>
        <UiCardPricing
            featured
            badge="Most popular"
            title="Team"
            :price="29"
            currency="EUR"
            period="/ month"
            text="For a team that plans its week together. Try it for two weeks before you pay."
            :features="[
                'Any number of projects',
                '25 people',
                'Shared calendars',
                'A year of history'
            ]"
            color="brand"
            animate="hover"
        >
            <template #actions><UiButton>Try it for 14 days</UiButton></template>
        </UiCardPricing>
        <UiCardPricing
            title="Business"
            :price="99"
            currency="EUR"
            period="/ month"
            text="For several teams under one roof."
            :features="[
                'Everything in Team',
                'Single sign-on',
                'History without end',
                'An answer within four hours, every day of the year'
            ]"
            color="brand"
            animate="hover"
        >
            <template #actions><UiButton variant="tonal">Talk to us</UiButton></template>
        </UiCardPricing>
    </UiCardPricingGroup>
    <!-- #endregion plans -->
</template>
