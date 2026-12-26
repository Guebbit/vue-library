<script setup lang="ts">
import { UiButton, UiDropdown, UiDropdownItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiButton variant="tonal" animate="hover" popovertarget="dropdown-outlined-plain"
        >Outlined<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9.5l6 6 6-6" />
            </g></svg
    ></UiButton>
    <UiDropdown id="dropdown-outlined-plain" variant="outlined">
        <UiDropdownItem>Today</UiDropdownItem>
        <UiDropdownItem pressed>This week</UiDropdownItem>
        <UiDropdownItem>This month</UiDropdownItem>
    </UiDropdown>
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <UiButton variant="tonal" animate="hover" popovertarget="dropdown-tonal-plain"
        >Tonal<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9.5l6 6 6-6" />
            </g></svg
    ></UiButton>
    <UiDropdown id="dropdown-tonal-plain" variant="tonal">
        <UiDropdownItem>Today</UiDropdownItem>
        <UiDropdownItem pressed>This week</UiDropdownItem>
        <UiDropdownItem>This month</UiDropdownItem>
    </UiDropdown>
    <!-- #endregion tonal -->
    <!-- #region top -->
    <UiButton variant="tonal" animate="hover" popovertarget="dropdown-top-plain"
        >Above<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9.5l6 6 6-6" />
            </g></svg
    ></UiButton>
    <UiDropdown id="dropdown-top-plain" placement="top">
        <UiDropdownItem>Today</UiDropdownItem>
        <UiDropdownItem pressed>This week</UiDropdownItem>
        <UiDropdownItem>This month</UiDropdownItem>
    </UiDropdown>
    <!-- #endregion top -->
    <!-- #region align-end -->
    <UiButton variant="tonal" animate="hover" popovertarget="dropdown-align-end-plain"
        >Up to its end<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9.5l6 6 6-6" />
            </g></svg
    ></UiButton>
    <UiDropdown id="dropdown-align-end-plain" align="end">
        <UiDropdownItem>Today</UiDropdownItem>
        <UiDropdownItem pressed>This week</UiDropdownItem>
        <UiDropdownItem>This month</UiDropdownItem>
    </UiDropdown>
    <!-- #endregion align-end -->
</template>
