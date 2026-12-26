<script setup lang="ts">
import { UiButton, UiCardEventLite } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region harbour -->
    <UiCardEventLite
        date="2027-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        color="brand"
        animate="hover"
    >
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
        <template #actions>
            <UiButton shape="pill" color="surface" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4Z" />
                    </svg>
                </template>
                Tickets
            </UiButton>
        </template>
    </UiCardEventLite>
    <!-- #endregion harbour -->
    <!-- #region moon -->
    <UiCardEventLite
        date="2027-08-21"
        locale="en"
        title="Moths by moonlight"
        :image="{ src: '/art/card-foil-moth.svg', alt: '' }"
        color="brand"
        animate="hover"
    >
        <p>A slow walk with lanterns, 21:30</p>
        <p>Botanical garden, south gate</p>
        <template #actions>
            <UiButton shape="pill" color="surface" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4Z" />
                    </svg>
                </template>
                Tickets
            </UiButton>
        </template>
    </UiCardEventLite>
    <!-- #endregion moon -->
</template>
