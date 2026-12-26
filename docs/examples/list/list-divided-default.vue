<script setup lang="ts">
import { UiList, UiListItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region divided -->
    <UiList divided :animate="['hover', 'active']">
        <UiListItem href="#">Profile</UiListItem>
        <UiListItem href="#" current>Notifications</UiListItem>
        <UiListItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Privacy and security
        </UiListItem>
        <UiListItem button>Sign out</UiListItem>
    </UiList>
    <!-- #endregion divided -->
</template>
