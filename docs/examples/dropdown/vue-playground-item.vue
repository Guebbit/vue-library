<script setup lang="ts">
import { UiDropdown, UiDropdownItem, type UiDropdownItemProps } from '@guebbit/vue-ui';
defineProps<{ values: UiDropdownItemProps }>();
</script>

<template>
    <UiDropdown in-page>
        <UiDropdownItem v-bind="values">Rename</UiDropdownItem>
        <UiDropdownItem>Share</UiDropdownItem>
    </UiDropdown>
</template>
