<script setup lang="ts">
import { UiButton, UiCardEventLong } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region mobile: stacked -->
    <UiCardEventLong
        date="1991-09-03"
        locale="en"
        title="Lorem Ipsum Sit Amet"
        subtitle="Consectetur Adipiscing Elit"
        :image="{ src: 'https://placedog.net/500/500', alt: '' }"
        stacked
        actions-align="end"
        animate="hover"
    >
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
        </p>
        <template #actions>
            <UiButton size="sm" animate="hover" variant="transparent">Details</UiButton>
            <UiButton size="sm" animate="hover" color="brand">Tickets</UiButton>
        </template>
        <template #icons>
            <a href="#" aria-label="Share">
                <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </a>
            <a href="#" aria-label="Bookmark">
                <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </a>
        </template>
    </UiCardEventLong>
    <!-- #endregion mobile -->
</template>
