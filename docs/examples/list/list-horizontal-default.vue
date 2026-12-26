<script setup lang="ts">
import { UiList, UiListItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region horizontal -->
    <UiList horizontal animate="hover">
        <UiListItem href="#">Lorem ipsum (is link)</UiListItem>
        <UiListItem href="#" icon-placement="end">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Consectetur adipiscing elit
        </UiListItem>
        <UiListItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Lorem ipsum dolor
            <br />
            sit amet
        </UiListItem>
    </UiList>
    <!-- #endregion horizontal -->
</template>
