<script setup lang="ts">
import { UiCardPricing } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region en: English -->
    <UiCardPricing title="Yearly" :price="1234.5" currency="EUR" locale="en" />
    <!-- #endregion en -->
    <!-- #region it: Italian -->
    <UiCardPricing title="Annuale" :price="1234.5" currency="EUR" locale="it" lang="it" />
    <!-- #endregion it -->
    <!-- #region ja: Japanese -->
    <UiCardPricing title="年額" :price="1234.5" currency="EUR" locale="ja" lang="ja" />
    <!-- #endregion ja -->
    <!-- #region sign: a sign of your own -->
    <UiCardPricing title="Day" :price="29" currency="Fr." currency-placement="end" />
    <!-- #endregion sign -->
    <!-- #region words: a ready text -->
    <UiCardPricing title="Business" price="Ask us" />
    <!-- #endregion words -->
    <!-- #region slot: the slot price -->
    <UiCardPricing title="Team" :price="29" currency="EUR" period="/ month">
        <template #price="{ figure }">
            <strong>{{ figure }}</strong>
        </template>
    </UiCardPricing>
    <!-- #endregion slot -->
</template>
