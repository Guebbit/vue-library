<script setup lang="ts">
import {
    UiField,
    UiInputChoiceCheckbox,
    UiInputChoiceRadio,
    UiInputChoiceSegmented,
    UiInputChoiceSwitch
} from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region sizes -->
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px">
        <UiInputChoiceCheckbox
            :model-value="true"
            name="c-size"
            label="Extra small"
            size="xs"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="true"
            name="c-size"
            label="Small"
            size="sm"
            animate="hover"
        />
        <UiInputChoiceCheckbox :model-value="true" name="c-size" label="Medium" animate="hover" />
        <UiInputChoiceCheckbox
            :model-value="true"
            name="c-size"
            label="Large"
            size="lg"
            animate="hover"
        />
        <UiInputChoiceCheckbox
            :model-value="true"
            name="c-size"
            label="Extra large"
            size="xl"
            animate="hover"
        />
    </div>
    <!-- #endregion sizes -->
    <!-- #region sizes-of-all -->
    <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px">
        <UiInputChoiceRadio
            model-value="Small"
            name="c-size-r"
            value="Small"
            label="Small"
            size="sm"
            animate="hover"
        />
        <UiInputChoiceSwitch
            :model-value="true"
            name="c-size-s"
            label="Small"
            size="sm"
            animate="hover"
        />
        <UiInputChoiceSegmented
            model-value="km"
            name="c-size-u"
            label="Small units"
            :options="[
                { value: 'km', label: 'km' },
                { value: 'mi', label: 'mi' }
            ]"
            size="sm"
            animate="hover"
        />
        <UiInputChoiceRadio
            model-value="Small"
            name="c-size-r"
            value="Large"
            label="Large"
            size="lg"
            animate="hover"
        />
        <UiInputChoiceSwitch
            :model-value="true"
            name="c-size-t"
            label="Large"
            size="lg"
            animate="hover"
        />
        <UiInputChoiceSegmented
            model-value="km"
            name="c-size-v"
            label="Large units"
            :options="[
                { value: 'km', label: 'km' },
                { value: 'mi', label: 'mi' }
            ]"
            size="lg"
            animate="hover"
        />
    </div>
    <!-- #endregion sizes-of-all -->
    <!-- #region disabled -->
    <div style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox :model-value="true" name="c-off" label="Seat reserved" disabled />
        <UiInputChoiceSwitch name="c-off-s" label="Night train" disabled />
        <UiInputChoiceSegmented
            model-value="second"
            name="c-class"
            label="Class"
            :options="[
                { value: 'second', label: 'Second' },
                { value: 'first', label: 'First' },
                { value: 'sleeper', label: 'Sleeper', disabled: true }
            ]"
            animate="hover"
        />
    </div>
    <!-- #endregion disabled -->
    <!-- #region error -->
    <div style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox
            name="c-terms"
            label="I accept the conditions of carriage"
            animate="hover"
            required
            aria-invalid="true"
        />
        <UiInputChoiceRadio
            name="c-pay"
            value="now"
            label="Pay now"
            animate="hover"
            aria-invalid="true"
        />
        <UiInputChoiceSwitch
            name="c-err-s"
            label="Share my position"
            animate="hover"
            aria-invalid="true"
        />
    </div>
    <!-- #endregion error -->
    <!-- #region success -->
    <div style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox
            :model-value="true"
            name="c-ok"
            label="Address checked"
            status="success"
            animate="hover"
        />
        <UiInputChoiceSwitch
            :model-value="true"
            name="c-ok-s"
            label="Two-step sign-in"
            status="success"
            animate="hover"
        />
    </div>
    <!-- #endregion success -->
    <!-- #region readonly -->
    <div style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox
            :model-value="true"
            name="c-ro"
            label="Included in your fare"
            readonly
        />
        <UiInputChoiceCheckbox name="c-ro" label="Lounge access" readonly />
    </div>
    <!-- #endregion readonly -->
    <!-- #region in-a-field -->
    <UiField
        label="Meal"
        hint="Served after take-off."
        error="Choose one of the three."
        required
        group
        :vars="{ 'group-direction': 'column' }"
        style="width: 20em; max-width: 100%"
    >
        <UiInputChoiceRadio name="c-meal" value="veg" label="Vegetarian" animate="hover" />
        <UiInputChoiceRadio name="c-meal" value="fish" label="Fish" animate="hover" />
        <UiInputChoiceRadio name="c-meal" value="none" label="No meal" animate="hover" />
    </UiField>
    <!-- #endregion in-a-field -->
</template>
