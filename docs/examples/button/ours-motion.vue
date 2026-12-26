<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiButton animate="always">Always engaged</UiButton>
    <!-- #endregion always -->
    <!-- #region active -->
    <UiButton animate="active" active>Engaged while active</UiButton>
    <!-- #endregion active -->
    <!-- #region chip-icon -->
    <UiButton
        chip
        variant="tonal"
        animate="hover"
        :vars="{ 'chip-icon-active-scale': 1.3, 'chip-icon-active-rotate': '180deg' }"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21 3.5 12.5a5.4 5.4 0 0 1 8.5-6.6 5.4 5.4 0 0 1 8.5 6.6z" />
            </svg>
        </template>
        Point at me
    </UiButton>
    <!-- #endregion chip-icon -->
</template>
