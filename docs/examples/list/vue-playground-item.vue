<script setup lang="ts">
import { UiList, UiListItem, type UiListItemProps } from '@guebbit/vue-ui';

defineProps<{ values: UiListItemProps }>();
</script>

<template>
    <UiList :animate="['hover', 'active']">
        <UiListItem v-bind="values">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
                    <path d="M3 22a9 9 0 0 1 18 0z" />
                </svg>
            </template>
            Profile
        </UiListItem>
        <UiListItem>Settings</UiListItem>
    </UiList>
</template>
