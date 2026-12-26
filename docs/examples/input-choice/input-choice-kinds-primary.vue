<script setup lang="ts">
import {
    UiInputChoiceCheckbox,
    UiInputChoiceRadioGroup,
    UiInputChoiceSwitch
} from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region checkbox -->
    <div role="group" aria-label="Send me" style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox
            :model-value="['offers', 'changes']"
            name="cb-send"
            value="offers"
            label="Offers"
            color="brand"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="['offers', 'changes']"
            name="cb-send"
            value="tips"
            label="Travel tips"
            color="brand"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="['offers', 'changes']"
            name="cb-send"
            value="changes"
            label="Changes to my trips"
            note="Gate, platform and time, as soon as we know."
            color="brand"
            animate="hover"
        />
    </div>
    <!-- #endregion checkbox -->
    <!-- #region mixed -->
    <div role="group" aria-label="Luggage" style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox
            name="cb-bags"
            value="all"
            label="All luggage"
            color="brand"
            indeterminate
            animate="hover"
        />
        <div style="display: grid; gap: 4px; padding-inline-start: 28px">
            <UiInputChoiceCheckbox
                :model-value="['cabin']"
                name="cb-bags"
                value="cabin"
                label="Cabin bag"
                color="brand"
                animate="hover"
            />
            <UiInputChoiceCheckbox
                :model-value="['cabin']"
                name="cb-bags"
                value="hold"
                label="Hold bag, 23 kg"
                color="brand"
                animate="hover"
            />
        </div>
    </div>
    <!-- #endregion mixed -->
    <!-- #region radio -->
    <UiInputChoiceRadioGroup
        model-value="window"
        name="cb-seat"
        label="Seat"
        :options="[
            { value: 'window', label: 'Window' },
            { value: 'aisle', label: 'Aisle' },
            { value: 'any', label: 'No wish' }
        ]"
        color="brand"
        animate="hover"
        style="display: grid; gap: 4px"
    />
    <!-- #endregion radio -->
    <!-- #region switch -->
    <div style="display: grid; gap: 4px">
        <UiInputChoiceSwitch
            :model-value="true"
            name="cb-quiet"
            label="Quiet coach"
            color="brand"
            animate="hover"
        />
        <UiInputChoiceSwitch name="cb-bike" label="Bring a bicycle" color="brand" animate="hover" />
    </div>
    <!-- #endregion switch -->
    <!-- #region reverse -->
    <div style="display: grid; gap: 12px; width: 20em; max-width: 100%">
        <UiInputChoiceSwitch
            :model-value="true"
            name="cb-sync"
            label="Offline maps"
            note="Keeps the maps of your next three trips on this phone."
            color="brand"
            reverse
            animate="hover"
        />
        <UiInputChoiceSwitch
            name="cb-roam"
            label="Use mobile data"
            color="brand"
            reverse
            animate="hover"
        />
        <UiInputChoiceCheckbox
            name="cb-terms"
            label="Remember this device"
            color="brand"
            reverse
            animate="hover"
        />
    </div>
    <!-- #endregion reverse -->
</template>
