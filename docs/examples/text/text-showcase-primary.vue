<script setup lang="ts">
import { UiText } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region turn -->
    <UiText href="#" animate="hover" color="brand" :vars="{ 'active-rotate': '180deg' }">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M10.1 4.8 10.4 1.6 13.6 1.6 13.9 4.8 15.7 5.6 18.2 3.5 20.5 5.8 18.4 8.3 19.2 10.1 22.4 10.4 22.4 13.6 19.2 13.9 18.4 15.7 20.5 18.2 18.2 20.5 15.7 18.4 13.9 19.2 13.6 22.4 10.4 22.4 10.1 19.2 8.3 18.4 5.8 20.5 3.5 18.2 5.6 15.7 4.8 13.9 1.6 13.6 1.6 10.4 4.8 10.1 5.6 8.3 3.5 5.8 5.8 3.5 8.3 5.6zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"
                />
            </svg>
        </template>
        Settings
    </UiText>
    <!-- #endregion turn -->
    <!-- #region grow -->
    <UiText
        href="#"
        animate="hover"
        color="brand"
        :vars="{ 'active-rotate': '0deg', 'active-scale': 1.5 }"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21 3.5 12.5a5.4 5.4 0 0 1 8.5-6.6 5.4 5.4 0 0 1 8.5 6.6z" />
            </svg>
        </template>
        Favourites
    </UiText>
    <!-- #endregion grow -->
    <!-- #region slide -->
    <UiText
        href="#"
        animate="hover"
        color="brand"
        :vars="{ 'active-rotate': '0deg', 'active-scale': 1, 'active-slide-x': '0.3em' }"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m13 4.5 7.5 7.5L13 19.5 11.5 18l5-5H4v-2h12.5l-5-5z" />
            </svg>
        </template>
        Read more
    </UiText>
    <!-- #endregion slide -->
    <!-- #region ring -->
    <UiText href="#" animate="hover" color="brand" :vars="{ 'active-rotate': '25deg' }">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 2a7 7 0 0 1 7 7v5l2 4H3l2-4V9a7 7 0 0 1 7-7zM9 19.5h6a3 3 0 0 1-6 0z"
                />
            </svg>
        </template>
        Alerts
    </UiText>
    <!-- #endregion ring -->
    <!-- #region column -->
    <UiText
        href="#"
        column
        animate="hover"
        color="brand"
        :vars="{ 'active-rotate': '0deg', 'active-slide-y': '-0.2em' }"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3 2 11.5h3V21h5v-6h4v6h5v-9.5h3z" />
            </svg>
        </template>
        Home
    </UiText>
    <!-- #endregion column -->
    <!-- #region squeeze -->
    <UiText href="#" squeeze animate="hover" color="brand" :vars="{ 'active-rotate': '180deg' }">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM3 22a9 9 0 0 1 18 0z" />
            </svg>
        </template>
        Profile
    </UiText>
    <!-- #endregion squeeze -->
</template>
