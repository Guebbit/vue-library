<script setup lang="ts">
import { UiButton, UiCardGlow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region spectrum -->
    <UiCardGlow
        href="#studio"
        glow="spectrum"
        animate="hover"
        overline="Studio"
        title="Describe it, then hear it"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" />
                <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
            </svg>
        </template>
        <p>Write a mood in one line and get a minute of music, in parts you can mix again.</p>
    </UiCardGlow>
    <!-- #endregion spectrum -->
    <!-- #region backlit -->
    <UiCardGlow
        glow="backlit"
        animate="hover"
        overline="Recommended"
        title="Team"
        subtitle="€ 29 a month, up to ten people"
    >
        <p>Shared folders, a history of ninety days and an answer within one working day.</p>
        <template #footer>
            <UiButton>Choose Team</UiButton>
        </template>
    </UiCardGlow>
    <!-- #endregion backlit -->
    <!-- #region still -->
    <UiCardGlow paused shape="rounded" animate="hover" overline="Soon" title="Offline notes">
        <p>Write on the train. Everything is sent when the signal comes back.</p>
    </UiCardGlow>
    <!-- #endregion still -->
</template>
