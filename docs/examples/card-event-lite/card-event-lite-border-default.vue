<script setup lang="ts">
import { UiButton, UiCardEventLite } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region border-active: always -->
    <UiCardEventLite
        date="2014-02-14"
        locale="en"
        title="Conference in Amsterdam"
        :image="{ src: 'https://placedog.net/600/400', alt: '' }"
        outline="always"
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
    <!-- #endregion border-active -->
    <!-- #region border-on-hover: hover -->
    <UiCardEventLite
        date="2014-02-14"
        locale="en"
        title="Conference in Amsterdam"
        :image="{ src: 'https://placedog.net/600/400', alt: '' }"
        outline="hover"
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
    <!-- #endregion border-on-hover -->
    <!-- #region border-on-active: active -->
    <UiCardEventLite
        date="2014-02-14"
        locale="en"
        title="Conference in Amsterdam"
        :image="{ src: 'https://placedog.net/600/400', alt: '' }"
        outline="active"
        animate="active"
        active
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
    <!-- #endregion border-on-active -->
</template>
