<script setup lang="ts">
import { UiList, UiListItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region nested -->
    <UiList animate="hover">
        <UiListItem>
            <template #icon>
                <img alt="" src="https://placedog.net/100/100" />
            </template>
            Sublist
        </UiListItem>
        <UiListItem>
            <template #nested>
                <UiList animate="hover">
                    <UiListItem>
                        <template #icon>
                            <img alt="" src="https://placedog.net/100/100" />
                        </template>
                        With image
                    </UiListItem>
                    <UiListItem>
                        <template #icon>
                            <svg viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="10" />
                            </svg>
                        </template>
                        With icon
                    </UiListItem>
                </UiList>
            </template>
        </UiListItem>
    </UiList>
    <!-- #endregion nested -->
</template>
