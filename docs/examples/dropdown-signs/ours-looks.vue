<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDropdownGroup, UiDropdownItem, UiDropdownSigns } from '@guebbit/vue-ui';

const falls = ref(0);
</script>

<template>
    <!-- #region once: they fall one time -->
    <div style="display: grid; gap: 16px; justify-items: center">
        <UiDropdownSigns :key="falls" in-page animate="once">
            <UiDropdownItem href="#">Lemonade</UiDropdownItem>
            <UiDropdownItem href="#">Fresh bread</UiDropdownItem>
            <UiDropdownItem href="#">Honey</UiDropdownItem>
        </UiDropdownSigns>
        <UiButton size="sm" variant="tonal" animate="hover" @click="falls++">Once more</UiButton>
    </div>
    <!-- #endregion once -->
    <!-- #region groups: arrows, hung by hand -->
    <UiDropdownSigns in-page as="nav" label="The park" arrows crooked color="brand">
        <UiDropdownGroup title="On foot">
            <UiDropdownItem href="#">Coast path</UiDropdownItem>
            <UiDropdownItem href="#" active>Three lakes</UiDropdownItem>
        </UiDropdownGroup>
        <UiDropdownGroup title="To rest">
            <UiDropdownItem href="#">Tea room</UiDropdownItem>
            <UiDropdownItem href="#" color="success">Meadow</UiDropdownItem>
        </UiDropdownGroup>
    </UiDropdownSigns>
    <!-- #endregion groups -->
</template>
