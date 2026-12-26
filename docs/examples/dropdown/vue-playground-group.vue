<script setup lang="ts">
import {
    UiDropdown,
    UiDropdownGroup,
    type UiDropdownGroupProps,
    UiDropdownItem
} from '@guebbit/vue-ui';
defineProps<{ values: UiDropdownGroupProps }>();
</script>

<template>
    <UiDropdown in-page as="div">
        <UiDropdownGroup v-bind="values">
            <UiDropdownItem href="#profile">Profile</UiDropdownItem>
            <UiDropdownItem href="#payments">Payments</UiDropdownItem>
        </UiDropdownGroup>
        <UiDropdownGroup>
            <UiDropdownItem>Sign out</UiDropdownItem>
        </UiDropdownGroup>
    </UiDropdown>
</template>
