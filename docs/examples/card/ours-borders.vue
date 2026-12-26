<script setup lang="ts">
import { UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region all-on-hover -->
    <UiCard variant="transparent" animate="hover" :border="{ when: 'hover' }" title="On every side">
        <p>While the pointer or the keyboard focus is on the card.</p>
    </UiCard>
    <!-- #endregion all-on-hover -->
    <!-- #region top-bottom-on-hover -->
    <UiCard
        variant="transparent"
        animate="hover"
        :border="[
            { side: 'top', when: 'hover' },
            { side: 'bottom', when: 'hover' }
        ]"
        title="Above and below"
    >
        <p>While the pointer or the keyboard focus is on the card.</p>
    </UiCard>
    <!-- #endregion top-bottom-on-hover -->
    <!-- #region left-right-on-active -->
    <UiCard
        variant="transparent"
        active
        :border="[
            { side: 'left', when: 'active' },
            { side: 'right', when: 'active' }
        ]"
        title="Selected, at the sides"
    >
        <p>While the card is active.</p>
    </UiCard>
    <!-- #endregion left-right-on-active -->
    <!-- #region top-bottom-on-active -->
    <UiCard
        variant="transparent"
        active
        :border="[
            { side: 'top', when: 'active' },
            { side: 'bottom', when: 'active' }
        ]"
        title="Selected, above and below"
    >
        <p>While the card is active.</p>
    </UiCard>
    <!-- #endregion top-bottom-on-active -->
</template>
