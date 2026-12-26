<script setup lang="ts">
import { UiButton, UiCardEventLong } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region filled -->
    <UiCardEventLong
        date="2027-09-03"
        locale="en"
        title="The sound of planets"
        subtitle="An evening at the observatory"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
        color="brand"
        actions-align="end"
        animate="hover"
    >
        <p>Radio signals from ten worlds, played live under the open dome.</p>
        <template #actions>
            <UiButton size="sm" animate="hover" variant="transparent">Details</UiButton>
            <UiButton size="sm" animate="hover" color="surface">Tickets</UiButton>
        </template>
        <template #icons>
            <a href="#" aria-label="Share">
                <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2l5 5h-4v8h-2V7H7ZM4 12h3v7h10v-7h3v10H4Z" />
                </svg>
            </a>
            <a href="#" aria-label="Save">
                <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 3h12v18l-6-4.5L6 21Z" />
                </svg>
            </a>
        </template>
    </UiCardEventLong>
    <!-- #endregion filled -->
    <!-- #region date-color -->
    <UiCardEventLong
        date="2027-09-18"
        locale="en"
        title="Last light on the lake"
        subtitle="Open air concert"
        :image="{ src: '/art/panel-strips-dusk.svg', alt: '' }"
        color="brand"
        actions-align="end"
        animate="hover"
        :vars="{ 'date-color': '122 31 61', 'on-date-color': '255 255 255' }"
    >
        <p>Four songs before the sun goes down, four after. Bring a blanket.</p>
        <template #actions>
            <UiButton size="sm" animate="hover" variant="transparent">Details</UiButton>
            <UiButton size="sm" animate="hover" color="surface">Tickets</UiButton>
        </template>
        <template #icons>
            <a href="#" aria-label="Share">
                <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2l5 5h-4v8h-2V7H7ZM4 12h3v7h10v-7h3v10H4Z" />
                </svg>
            </a>
            <a href="#" aria-label="Save">
                <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 3h12v18l-6-4.5L6 21Z" />
                </svg>
            </a>
        </template>
    </UiCardEventLong>
    <!-- #endregion date-color -->
</template>
