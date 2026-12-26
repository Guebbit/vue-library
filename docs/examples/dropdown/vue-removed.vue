<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDropdown, UiDropdownItem } from '@guebbit/vue-ui';

const isThere = ref(true);

const isOpen = ref(false);
</script>

<template>
    <!-- #region keep-alive -->
    <UiButton animate="hover" popovertarget="dropdown-keep-alive">Go to</UiButton>
    <KeepAlive>
        <UiDropdown v-if="isThere" id="dropdown-keep-alive" v-model:open="isOpen">
            <UiDropdownItem keep-open @click="isThere = false">Another view</UiDropdownItem>
        </UiDropdown>
    </KeepAlive>
    <UiButton variant="tonal" animate="hover" @click="isThere = !isThere">Change the view</UiButton>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <!-- #endregion keep-alive -->
</template>
