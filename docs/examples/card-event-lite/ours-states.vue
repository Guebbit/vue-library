<script setup lang="ts">
import { UiButton, UiCardEventLite } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiCardEventLite
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        color="brand"
        animate="always"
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
    <!-- #endregion always -->
    <!-- #region disabled -->
    <UiCardEventLite
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        animate="hover"
        disabled
    >
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
        <template #actions>
            <UiButton shape="pill" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4Z" />
                    </svg>
                </template>
                Tickets
            </UiButton>
        </template>
    </UiCardEventLite>
    <!-- #endregion disabled -->
    <!-- #region hide-year: without the year -->
    <UiCardEventLite
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        hide-year
        animate="hover"
    >
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
    </UiCardEventLite>
    <!-- #endregion hide-year -->
    <!-- #region hide-year-stacked: without the year, stacked -->
    <UiCardEventLite
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        hide-year
        stacked
        animate="hover"
    >
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
    </UiCardEventLite>
    <!-- #endregion hide-year-stacked -->
    <!-- #region days: several days -->
    <UiCardEventLite
        date="2030-08-14"
        date-label="14 to 16 August 2030"
        locale="en"
        title="Harbour days"
        :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
        animate="hover"
    >
        <p>14 to 16 August, all day</p>
    </UiCardEventLite>
    <!-- #endregion days -->
</template>
