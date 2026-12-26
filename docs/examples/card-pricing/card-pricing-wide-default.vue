<script setup lang="ts">
import { UiButton, UiCardPricing } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region wide -->
    <UiCardPricing
        layout="wide"
        title="Lifetime"
        :price="490"
        currency="EUR"
        period="once"
        text="Pay once and keep everything in Team for as long as the product lives. Made for studios that do not like subscriptions."
        :features="[
            'Everything in Team',
            'Every later version',
            'Two days of training',
            'Paid by bank transfer'
        ]"
        note="You have 30 days to change your mind."
        animate="hover"
    >
        <template #actions><UiButton>Buy for life</UiButton></template>
    </UiCardPricing>
    <!-- #endregion wide -->
</template>
