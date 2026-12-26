<script setup lang="ts">
import { UiButton, UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region resting -->
    <UiCard
        elevation="elevated"
        :border="{ when: 'always' }"
        actions-placement="header"
        :vars="{ 'icon-color': '253 126 20' }"
        style="--border-color: var(--cyan-500); --shadow-color: 253 126 20"
    >
        <template #header>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <span class="card-title">Lorem Ipsum</span>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
        <template #actions>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion resting -->
    <!-- #region engaged -->
    <UiCard
        animate="hover"
        :heading-level="2"
        title="Title of lorem ipsum"
        :vars="{ 'title-color': '253 126 20', 'active-main-color': 'var(--cyan-500)' }"
        :style="{ '--card-active-main-color-opacity': '.4', '--shadow-color': '253 126 20' }"
    >
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion engaged -->
    <!-- #region overlay -->
    <UiCard
        color="brand"
        overlay
        title-placement="header"
        title="Lorem Ipsum"
        :background="{ alt: '', src: 'https://placedog.net/600/600' }"
    >
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt
        </p>
        <template #actions>
            <UiButton size="sm" animate="hover"> 1000 € </UiButton>
        </template>
    </UiCard>
    <!-- #endregion overlay -->
</template>
