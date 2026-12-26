<script setup lang="ts">
import { UiList, UiListItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region menu -->
    <UiList :animate="['hover', 'active']" color="brand">
        <UiListItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3 2 11.5h3V21h5v-6h4v6h5v-9.5h3z" />
                </svg>
            </template>
            Home
        </UiListItem>
        <UiListItem href="#" current>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 5h18v2l-9 6-9-6zm0 4.5 9 6 9-6V19H3z" />
                </svg>
            </template>
            Messages
        </UiListItem>
        <UiListItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21 3.5 12.5a5.4 5.4 0 0 1 8.5-6.6 5.4 5.4 0 0 1 8.5 6.6z" />
                </svg>
            </template>
            Favourites
        </UiListItem>
        <UiListItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M10.1 4.8 10.4 1.6 13.6 1.6 13.9 4.8 15.7 5.6 18.2 3.5 20.5 5.8 18.4 8.3 19.2 10.1 22.4 10.4 22.4 13.6 19.2 13.9 18.4 15.7 20.5 18.2 18.2 20.5 15.7 18.4 13.9 19.2 13.6 22.4 10.4 22.4 10.1 19.2 8.3 18.4 5.8 20.5 3.5 18.2 5.6 15.7 4.8 13.9 1.6 13.6 1.6 10.4 4.8 10.1 5.6 8.3 3.5 5.8 5.8 3.5 8.3 5.6zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"
                    />
                </svg>
            </template>
            Settings
        </UiListItem>
    </UiList>
    <!-- #endregion menu -->
    <!-- #region cards -->
    <UiList
        elevation="elevated"
        animate="hover"
        color="brand"
        :vars="{ margin: '0.5em 0', 'border-radius': '8px' }"
    >
        <UiListItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"
                    />
                </svg>
            </template>
            Delivery address
        </UiListItem>
        <UiListItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 10V7a5 5 0 0 1 10 0v3h2v11H5V10zm2 0h6V7a3 3 0 0 0-6 0z" />
                </svg>
            </template>
            Password
        </UiListItem>
        <UiListItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M12 2a7 7 0 0 1 7 7v5l2 4H3l2-4V9a7 7 0 0 1 7-7zM9 19.5h6a3 3 0 0 1-6 0z"
                    />
                </svg>
            </template>
            Notifications
        </UiListItem>
    </UiList>
    <!-- #endregion cards -->
</template>
