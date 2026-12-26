<script setup lang="ts">
import { UiButton, UiDropdown, UiDropdownGroup, UiDropdownItem } from '@guebbit/vue-ui';
</script>

<template>
    <UiButton animate="hover" popovertarget="dropdown-link">Menu</UiButton>
    <UiDropdown id="dropdown-link" as="nav" label="Main">
        <UiDropdownGroup>
            <UiDropdownItem to="/">Home</UiDropdownItem>
            <UiDropdownItem to="/orders">Orders</UiDropdownItem>
            <UiDropdownItem to="/settings">Settings</UiDropdownItem>
        </UiDropdownGroup>
    </UiDropdown>
    <div>
        Address: <output aria-label="Address">{{ $route.path }}</output>
    </div>
</template>
