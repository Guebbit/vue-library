<script setup lang="ts">
import { UiDisclosureFold, type UiDisclosureFoldProps } from '@guebbit/vue-ui';
defineProps<{ values: UiDisclosureFoldProps }>();
</script>

<template>
    <UiDisclosureFold v-bind="values">
        <template #panels>
            <div>One loaf of sourdough, a kilo, baked dark.</div>
            <div>Six rolls with seeds.</div>
            <div>A jar of the jam of the month.</div>
        </template>
    </UiDisclosureFold>
</template>
