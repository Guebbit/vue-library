<script setup lang="ts">
import {
    UiField,
    type UiFieldProps,
    UiInput,
    type UiInputProps
} from '@guebbit/vue-ui';

/** The field's own words, and whatever else its input needs. */
interface Props extends Pick<
    UiFieldProps,
    'label' | 'hint' | 'error' | 'required'
> {
    input?: UiInputProps;
}

defineProps<Props>();

const model = defineModel<string>({ required: true });
</script>

<template>
    <UiField
        :label="label"
        :hint="hint"
        :error="error"
        :required="required"
    >
        <UiInput v-bind="input" v-model="model" />
    </UiField>
</template>
