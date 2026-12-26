<script setup lang="ts">
import { UiCardEventLite } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region href -->
    <UiCardEventLite
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        href="#night-sailing"
        animate="hover"
    >
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
    </UiCardEventLite>
    <!-- #endregion href -->
    <!-- #region to: a route -->
    <UiCardEventLite
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        to="/events/night-sailing"
        animate="hover"
    >
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
    </UiCardEventLite>
    <!-- #endregion to -->
    <!-- #region current: the open page -->
    <UiCardEventLite
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        href="#here"
        current
        animate="active"
    >
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
    </UiCardEventLite>
    <!-- #endregion current -->
    <!-- #region disabled -->
    <UiCardEventLite
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        href="#night-sailing"
        outline="hover"
        animate="hover"
        disabled
    >
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
    </UiCardEventLite>
    <!-- #endregion disabled -->
</template>
