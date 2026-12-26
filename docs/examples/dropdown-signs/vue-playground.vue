<script setup lang="ts">
import {
    UiButton,
    UiDropdownItem,
    UiDropdownSigns,
    type UiDropdownSignsProps
} from '@guebbit/vue-ui';
defineProps<{ values: UiDropdownSignsProps }>();
</script>

<template>
    <UiButton popovertarget="signs-playground">Trails</UiButton>
    <UiDropdownSigns v-bind="values" id="signs-playground">
        <UiDropdownItem href="#">Coast path</UiDropdownItem>
        <UiDropdownItem href="#" current>Old railway</UiDropdownItem>
        <UiDropdownItem href="#">Three lakes</UiDropdownItem>
        <UiDropdownItem danger>Close the park</UiDropdownItem>
    </UiDropdownSigns>
</template>
