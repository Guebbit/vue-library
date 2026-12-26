<script setup lang="ts">
import { UiButton, UiCardPricing } from '@guebbit/vue-ui';

const features = ['25 people', 'Shared calendars', 'Answers in a day'];
</script>

<template>
    <!-- #region feature -->
    <UiCardPricing
        title="Team"
        :price="29"
        currency="EUR"
        period="/ month"
        :features="features"
        animate="hover"
    >
        <template #feature="{ feature, index }">
            <a v-if="index === 1" href="#use" style="text-decoration: underline">{{ feature }}</a>
        </template>
        <template #actions><UiButton variant="tonal">Choose Team</UiButton></template>
    </UiCardPricing>
    <!-- #endregion feature -->
</template>
