<script setup lang="ts">
import { UiCardBook } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region to: a route -->
    <div>
        <UiCardBook
            title="Red Dunes"
            :image="{ src: '/art/panel-wall-dunes.svg', alt: '' }"
            to="/next"
            animate="hover"
            style="width: 150px"
            :vars="{ 'image-aspect-ratio': '2 / 3', padding: '14px', 'spine-width': '36px' }"
        />
        <div>
            Address: <output aria-label="Address">{{ $route.path }}</output>
        </div>
    </div>
    <!-- #endregion to -->
    <!-- #region current: the open page -->
    <UiCardBook
        title="Lantern Point"
        :image="{ src: '/art/panel-wall-coast.svg', alt: '' }"
        to="/other"
        current
        animate="active"
        style="width: 150px"
        :vars="{ 'image-aspect-ratio': '2 / 3', padding: '14px', 'spine-width': '36px' }"
    />
    <!-- #endregion current -->
    <!-- #region disabled -->
    <UiCardBook
        title="Moon Over the Bay"
        :image="{ src: '/art/panel-wall-moon.svg', alt: '' }"
        href="#"
        animate="hover"
        disabled
        style="width: 150px"
        :vars="{ 'image-aspect-ratio': '2 / 3', padding: '14px', 'spine-width': '36px' }"
    />
    <!-- #endregion disabled -->
</template>
