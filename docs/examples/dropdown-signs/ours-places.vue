<script setup lang="ts">
import { UiButton, UiDropdownItem, UiDropdownSigns } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region top -->
    <UiButton animate="hover" popovertarget="dropdown-signs-top">Over</UiButton>
    <UiDropdownSigns id="dropdown-signs-top" placement="top">
        <UiDropdownItem>Bread from the oven</UiDropdownItem>
        <UiDropdownItem>Soup of the day</UiDropdownItem>
        <UiDropdownItem>Plum cake</UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion top -->
    <!-- #region start -->
    <UiButton animate="hover" popovertarget="dropdown-signs-start">Before</UiButton>
    <UiDropdownSigns id="dropdown-signs-start" placement="start">
        <UiDropdownItem>Bread from the oven</UiDropdownItem>
        <UiDropdownItem>Soup of the day</UiDropdownItem>
        <UiDropdownItem>Plum cake</UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion start -->
    <!-- #region center -->
    <UiButton animate="hover" popovertarget="dropdown-signs-center">Middle</UiButton>
    <UiDropdownSigns id="dropdown-signs-center" align="center">
        <UiDropdownItem>Bread from the oven</UiDropdownItem>
        <UiDropdownItem>Soup of the day</UiDropdownItem>
        <UiDropdownItem>Plum cake</UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion center -->
    <!-- #region end -->
    <UiButton animate="hover" popovertarget="dropdown-signs-end">Up to</UiButton>
    <UiDropdownSigns id="dropdown-signs-end" align="end">
        <UiDropdownItem>Bread from the oven</UiDropdownItem>
        <UiDropdownItem>Soup of the day</UiDropdownItem>
        <UiDropdownItem>Plum cake</UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion end -->
</template>
