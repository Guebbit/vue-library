<script setup lang="ts">
import { ref } from 'vue';
import { UiList, UiListItem } from '@guebbit/vue-ui';

const count = ref(0);
</script>

<template>
    <!-- #region buttons -->
    <UiList divided animate="hover">
        <UiListItem button @click="count++">Add one</UiListItem>
        <UiListItem button disabled @click="count++">Not now</UiListItem>
    </UiList>
    <div>
        Count: <output aria-label="Count">{{ count }}</output>
    </div>
    <!-- #endregion buttons -->
    <!-- #region links -->
    <UiList divided animate="hover">
        <UiListItem href="#terms" target="_blank">Terms, in a new tab</UiListItem>
        <UiListItem href="#archive" disabled @click="count++">Archive</UiListItem>
    </UiList>
    <div>
        Count: <output aria-label="Count">{{ count }}</output>
    </div>
    <!-- #endregion links -->
</template>
