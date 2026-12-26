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
            name="c-send"
            value="offers"
            label="Offers"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="['offers', 'changes']"
            name="c-send"
            value="tips"
            label="Travel tips"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="['offers', 'changes']"
            name="c-send"
            value="changes"
            label="Changes to my trips"
            note="Gate, platform and time, as soon as we know."
            animate="hover"
        />
    </div>
    <!-- #endregion checkbox -->
    <!-- #region mixed -->
    <div role="group" aria-label="Luggage" style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox
            name="c-bags"
            value="all"
            label="All luggage"
            indeterminate
            animate="hover"
        />
        <div style="display: grid; gap: 4px; padding-inline-start: 28px">
            <UiInputChoiceCheckbox
                :model-value="['cabin']"
                name="c-bags"
                value="cabin"
                label="Cabin bag"
                animate="hover"
            />
            <UiInputChoiceCheckbox
                :model-value="['cabin']"
                name="c-bags"
                value="hold"
                label="Hold bag, 23 kg"
                animate="hover"
            />
        </div>
    </div>
    <!-- #endregion mixed -->
    <!-- #region radio -->
    <UiInputChoiceRadioGroup
        model-value="window"
        name="c-seat"
        label="Seat"
        :options="[
            { value: 'window', label: 'Window' },
            { value: 'aisle', label: 'Aisle' },
            { value: 'any', label: 'No wish' }
        ]"
        animate="hover"
        style="display: grid; gap: 4px"
    />
    <!-- #endregion radio -->
    <!-- #region switch -->
    <div style="display: grid; gap: 4px">
        <UiInputChoiceSwitch
            :model-value="true"
            name="c-quiet"
            label="Quiet coach"
            animate="hover"
        />
        <UiInputChoiceSwitch name="c-bike" label="Bring a bicycle" animate="hover" />
    </div>
    <!-- #endregion switch -->
    <!-- #region reverse -->
    <div style="display: grid; gap: 12px; width: 20em; max-width: 100%">
        <UiInputChoiceSwitch
            :model-value="true"
            name="c-sync"
            label="Offline maps"
            note="Keeps the maps of your next three trips on this phone."
            reverse
            animate="hover"
        />
        <UiInputChoiceSwitch name="c-roam" label="Use mobile data" reverse animate="hover" />
        <UiInputChoiceCheckbox
            name="c-terms"
            label="Remember this device"
            reverse
            animate="hover"
        />
    </div>
    <!-- #endregion reverse -->
</template>
