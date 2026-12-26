<script setup lang="ts">
import { UiList, UiListItem, type UiListProps } from '@guebbit/vue-ui';

defineProps<{ values: UiListProps }>();
</script>

<template>
    <UiList v-bind="values">
        <UiListItem href="#profile">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
                    <path d="M3 22a9 9 0 0 1 18 0z" />
                </svg>
            </template>
            Profile
        </UiListItem>
        <UiListItem href="#messages" current>Messages</UiListItem>
        <UiListItem href="#settings">Settings</UiListItem>
    </UiList>
</template>
