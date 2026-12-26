<script setup lang="ts">
import { UiButton, UiDropdown, UiDropdownItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region start -->
    <UiButton variant="tonal" animate="hover" popovertarget="dropdown-start">Start</UiButton>
    <UiDropdown id="dropdown-start" placement="start">
        <UiDropdownItem>Today</UiDropdownItem>
        <UiDropdownItem>This week</UiDropdownItem>
    </UiDropdown>
    <!-- #endregion start -->
    <!-- #region center: in the middle -->
    <UiButton variant="tonal" animate="hover" popovertarget="dropdown-center">
        In the middle of its button
    </UiButton>
    <UiDropdown id="dropdown-center" align="center">
        <UiDropdownItem>Today</UiDropdownItem>
        <UiDropdownItem>This week</UiDropdownItem>
    </UiDropdown>
    <!-- #endregion center -->
    <!-- #region entries: one entry apart -->
    <UiDropdown in-page>
        <UiDropdownItem color="success">Pay now</UiDropdownItem>
        <UiDropdownItem active>Pay later</UiDropdownItem>
        <UiDropdownItem>Ask a question</UiDropdownItem>
    </UiDropdown>
    <!-- #endregion entries -->
</template>
