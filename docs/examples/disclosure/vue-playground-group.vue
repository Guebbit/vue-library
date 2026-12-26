<script setup lang="ts">
import { UiDisclosure, UiDisclosureGroup, type UiDisclosureGroupProps } from '@guebbit/vue-ui';
defineProps<{ values: UiDisclosureGroupProps }>();
</script>

<template>
    <UiDisclosureGroup v-bind="values">
        <UiDisclosure label="Rooms">Nine rooms.</UiDisclosure>
        <UiDisclosure label="Garden">A table for twelve.</UiDisclosure>
        <UiDisclosure label="Workshop">Tools and a pump.</UiDisclosure>
    </UiDisclosureGroup>
</template>
