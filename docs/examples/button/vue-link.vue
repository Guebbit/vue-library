<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region href -->
    <UiButton href="#link" variant="tonal" animate="hover">A place on this page</UiButton>
    <!-- #endregion href -->
    <!-- #region to -->
    <UiButton to="/next" variant="tonal" animate="hover">Next page</UiButton>
    <div>
        Address: <output aria-label="Address">{{ $route.path }}</output>
    </div>
    <!-- #endregion to -->
    <!-- #region current -->
    <UiButton href="#link" variant="tonal" animate="active" current>You are here</UiButton>
    <!-- #endregion current -->
    <!-- #region disabled -->
    <UiButton to="/other" variant="tonal" animate="hover" disabled>Not yet</UiButton>
    <!-- #endregion disabled -->
</template>
