<script setup lang="ts">
import { UiButton, UiDropdown, UiDropdownItem, type UiDropdownProps } from '@guebbit/vue-ui';
defineProps<{ values: UiDropdownProps }>();
</script>

<template>
    <UiButton popovertarget="dropdown-playground">Photo</UiButton>
    <UiDropdown v-bind="values" id="dropdown-playground">
        <UiDropdownItem>Rename</UiDropdownItem>
        <UiDropdownItem pressed>Star</UiDropdownItem>
        <UiDropdownItem danger>Delete</UiDropdownItem>
    </UiDropdown>
</template>
