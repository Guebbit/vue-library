<script setup lang="ts">
import { UiButton, UiCardPricing, type UiCardPricingProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardPricingProps }>();
</script>

<template>
    <UiCardPricing v-bind="values">
        <template #actions><UiButton>Choose Team</UiButton></template>
    </UiCardPricing>
</template>
