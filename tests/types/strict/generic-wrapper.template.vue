<script setup lang="ts" generic="T extends string | number">
/**
 * Every choice inside a generic component of an app, whose own item type is still open.
 * Compiled by `npm run type-check`, never run.
 */
import {
    type ChoiceOption,
    UiButtonGroup,
    UiCardChooseOption,
    UiInputChoiceCard,
    UiInputChoiceCheckbox,
    UiInputChoiceRadio,
    UiInputChoiceRadioGroup,
    UiInputChoiceSegmented,
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiPanelStrips
} from '@guebbit/vue-ui';

const { options } = defineProps<{ options: readonly ChoiceOption<T>[] }>();

const one = defineModel<T>({ required: true });

const several = defineModel<T[]>('several', { required: true });

const strips = options.map(({ value, label }) => ({ value, title: label }));
</script>

<template>
    <UiInputSelect v-model="one" :options="options" />
    <UiInputSelectList v-model="one" :options="options" />
    <UiInputSelectList v-model="several" :options="options" multiple />
    <UiInputSelectChips v-model="one" :options="options" :multiple="false" />
    <UiInputSelectChips v-model="several" :options="options" />
    <UiInputChoiceRadioGroup v-model="one" label="x" :options="options" />
    <UiInputChoiceSegmented v-model="one" label="x" :options="options" />
    <UiInputChoiceSegmented v-model="several" label="x" :options="options" multiple />
    <UiCardChooseOption v-model="one" title="x" :options="options" />
    <UiCardChooseOption v-model="several" title="x" :options="options" multiple />
    <UiButtonGroup v-model="one" label="x" />
    <UiButtonGroup v-model="several" label="x" multiple />
    <UiPanelStrips v-model="one" mode="choice" label="x" :items="strips" />
    <template v-for="{ value, label } in options" :key="value">
        <UiInputChoiceRadio v-model="one" :value="value" :label="label" />
        <UiInputChoiceCheckbox v-model="several" :value="value" :label="label" />
        <UiInputChoiceCard v-model="one" type="radio" :value="value" :label="label" />
        <UiInputChoiceCard v-model="several" :value="value" :label="label" />
    </template>
</template>
