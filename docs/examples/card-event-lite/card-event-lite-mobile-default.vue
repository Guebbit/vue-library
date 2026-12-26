<script setup lang="ts">
import { UiButton, UiCardEventLite } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region mobile: stacked -->
    <UiCardEventLite
        date="2014-02-14"
        locale="en"
        title="Conference in Amsterdam"
        :image="{ src: 'https://placedog.net/600/400', alt: '' }"
        stacked
        animate="hover"
    >
        <p>08 AM - 04 PM</p>
        <p>Speaker: Daniel Hill</p>
        <template #actions>
            <UiButton shape="pill" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                    </svg>
                </template>
                Details
            </UiButton>
            <UiButton shape="pill" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                    </svg>
                </template>
                Tickets
            </UiButton>
        </template>
    </UiCardEventLite>
    <!-- #endregion mobile -->
    <!-- #region mobile-border: stacked, outlined -->
    <UiCardEventLite
        date="2014-02-14"
        locale="en"
        title="Conference in Amsterdam"
        :image="{ src: 'https://placedog.net/600/400', alt: '' }"
        outline="always"
        stacked
        animate="hover"
    >
        <p>08 AM - 04 PM</p>
        <p>Speaker: Daniel Hill</p>
        <template #actions>
            <UiButton shape="pill" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                    </svg>
                </template>
                Details
            </UiButton>
            <UiButton shape="pill" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                    </svg>
                </template>
                Tickets
            </UiButton>
        </template>
    </UiCardEventLite>
    <!-- #endregion mobile-border -->
</template>
