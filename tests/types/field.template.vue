<script setup lang="ts">
/** The types of the field in a template. Compiled by `npm run type-check`, never run. */
import { UiField } from '@guebbit/vue-ui';
</script>

<template>
    <UiField label="Email" :invalid="undefined">
        <template #default="{ control }">
            <input v-bind="control" type="text" />
        </template>
        <template #hint>Help</template>
    </UiField>

    <!-- @vue-expect-error the label is missing -->
    <UiField />

    <!-- @vue-expect-error no such layout -->
    <UiField label="Email" layout="side" />
</template>
