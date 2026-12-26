<script setup lang="ts" generic="T extends string | number">
import { type ChoiceOption, UiInputSelect } from '@guebbit/vue-ui';

// `NoInfer`: the model says what the values are, and an option that
// fits none is an error.
defineProps<{ options: readonly ChoiceOption<NoInfer<T>>[] }>();

const model = defineModel<T>({ required: true });
</script>

<template>
    <UiInputSelect
        v-model="model"
        :options="options"
        variant="outlined"
    />
</template>
