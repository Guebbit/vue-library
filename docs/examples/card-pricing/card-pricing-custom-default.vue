<script setup lang="ts">
import { UiButton, UiCardPricing } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region custom -->
    <UiCardPricing
        variant="transparent"
        elevation="elevated"
        blurred
        title="Night pass"
        :price="10"
        currency="EUR"
        text="One evening under the dark sky of the valley, with a guide, a telescope and something warm to drink."
        animate="hover"
        style="--shadow-color: 0 188 212"
    >
        <template #actions><UiButton>Book a night</UiButton></template>
    </UiCardPricing>
    <!-- #endregion custom -->
</template>
