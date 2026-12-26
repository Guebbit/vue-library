<script setup lang="ts">
import { UiButton, UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region tonal -->
    <UiCard
        variant="tonal"
        animate="hover"
        :heading-level="2"
        title="Title of Tonal"
        subtitle="A tint of the role, the text of the page"
    >
        <p>
            The quiet card: for a note, or for a grid where the full colour would be too loud. It
            lies flat on the page and rises a little when engaged.
        </p>
    </UiCard>
    <!-- #endregion tonal -->
    <!-- #region tonal-link -->
    <UiCard
        href="#"
        variant="tonal"
        shape="rounded"
        animate="hover"
        title-placement="header"
        :heading-level="2"
        title="Tonal, rounded, a link"
    >
        <template #header>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>The whole card is the link. On hover and on keyboard focus the tint grows stronger.</p>
    </UiCard>
    <!-- #endregion tonal-link -->
    <!-- #region tonal-actions -->
    <UiCard variant="tonal" :heading-level="2" title="Tonal with an action" actions-align="end">
        <p>A filled button keeps the full colour of the role and stands out on the tint.</p>
        <template #actions>
            <UiButton size="sm" animate="hover"> Read more </UiButton>
        </template>
    </UiCard>
    <!-- #endregion tonal-actions -->
</template>
