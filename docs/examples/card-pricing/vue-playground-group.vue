<script setup lang="ts">
import { UiCardPricing, UiCardPricingGroup, type UiCardPricingGroupProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardPricingGroupProps }>();
</script>

<template>
    <UiCardPricingGroup v-bind="values">
        <UiCardPricing title="Starter" :price="0" currency="EUR" />
        <UiCardPricing title="Team" :price="29" currency="EUR" />
        <UiCardPricing title="Business" :price="99" currency="EUR" />
    </UiCardPricingGroup>
</template>
