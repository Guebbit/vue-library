<script setup lang="ts">
import { UiList, UiListItem } from '@guebbit/vue-ui';
</script>

<template>
    <UiList :animate="['hover', 'active']">
        <UiListItem to="/">Home</UiListItem>
        <UiListItem to="/orders">Orders</UiListItem>
        <UiListItem to="/settings">Settings</UiListItem>
    </UiList>
</template>
