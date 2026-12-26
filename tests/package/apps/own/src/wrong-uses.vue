<script setup lang="ts">
import AppButton from './app-button.vue';
import AppField from './app-field.vue';
import AppSelect from './app-select.vue';

const options = [{ value: 's', label: 'Small' }] as const;
</script>

<template>
    <!-- Never loaded, only compiled: a wrong use that passes is an error here. -->

    <!-- @vue-expect-error the word is `outlined` -->
    <AppButton variant="outline">Save</AppButton>

    <!-- @vue-expect-error `xl` is no value of the options -->
    <AppSelect model-value="xl" :options="options" />

    <!-- @vue-expect-error the word is `sm` -->
    <AppField model-value="" label="Name" :input="{ size: 'small' }" />
</template>
