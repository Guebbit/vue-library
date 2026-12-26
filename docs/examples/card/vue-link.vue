<script setup lang="ts">
import { UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region href -->
    <UiCard href="#fir-wood" animate="hover" title="Fir wood">
        <p>An easy round walk, open all year.</p>
    </UiCard>
    <!-- #endregion href -->
    <!-- #region to -->
    <UiCard to="/next" animate="hover" title="The night ascent">
        <p>2 914 m, by head torch.</p>
    </UiCard>
    <div>
        Address: <output aria-label="Address">{{ $route.path }}</output>
    </div>
    <!-- #endregion to -->
    <!-- #region current -->
    <UiCard href="#lake" animate="active" current title="Across the lake">
        <p>The page you are on.</p>
    </UiCard>
    <!-- #endregion current -->
    <!-- #region disabled -->
    <UiCard to="/other" animate="hover" disabled title="Winter tour">
        <p>Not open yet.</p>
    </UiCard>
    <!-- #endregion disabled -->
</template>
