<script setup lang="ts">
import { UiCardPricing, UiCardPricingGroup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiCardPricingGroup>
        <UiCardPricing
            title="All sides"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="{ when: 'always' }"
        />
        <UiCardPricing
            title="Left and right"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="[
                { side: 'left', when: 'always' },
                { side: 'right', when: 'always' }
            ]"
        />
        <UiCardPricing
            title="Top and bottom"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="[
                { side: 'top', when: 'always' },
                { side: 'bottom', when: 'always' }
            ]"
        />
    </UiCardPricingGroup>
    <!-- #endregion always -->
    <!-- #region active: while selected -->
    <UiCardPricingGroup>
        <UiCardPricing
            title="All sides"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="{ when: 'active' }"
            active
        />
        <UiCardPricing
            title="Left and right"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="[
                { side: 'left', when: 'active' },
                { side: 'right', when: 'active' }
            ]"
            active
        />
        <UiCardPricing
            title="Top and bottom"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="[
                { side: 'top', when: 'active' },
                { side: 'bottom', when: 'active' }
            ]"
            active
        />
    </UiCardPricingGroup>
    <!-- #endregion active -->
    <!-- #region hover -->
    <UiCardPricingGroup>
        <UiCardPricing
            title="All sides"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="{ when: 'hover' }"
        />
        <UiCardPricing
            title="Left and right"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="[
                { side: 'left', when: 'hover' },
                { side: 'right', when: 'hover' }
            ]"
        />
        <UiCardPricing
            title="Top and bottom"
            :price="8"
            currency="EUR"
            text="The line has the colour of the plan."
            :border="[
                { side: 'top', when: 'hover' },
                { side: 'bottom', when: 'hover' }
            ]"
        />
    </UiCardPricingGroup>
    <!-- #endregion hover -->
</template>
