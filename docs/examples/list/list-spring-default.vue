<script setup lang="ts">
import { UiList, UiListItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region spring -->
    <UiList spring elevation="elevated" animate="hover" :vars="{ margin: '0.5em 0' }">
        <UiListItem>
            <template #icon>
                <img alt="" src="https://placedog.net/100/100" />
            </template>
            Lorem ipsum dolor sit amet
        </UiListItem>
        <UiListItem icon-placement="end">
            <template #icon>
                <img alt="" src="https://placedog.net/100/100" />
            </template>
            Consectetur adipiscing elit
        </UiListItem>
        <UiListItem> Sed do eiusmod tempor incididunt </UiListItem>
        <UiListItem>
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Ut labore et dolore magna aliqua
        </UiListItem>
    </UiList>
    <!-- #endregion spring -->
</template>
