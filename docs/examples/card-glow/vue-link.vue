<script setup lang="ts">
import { UiCardGlow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region to: a route -->
    <UiCardGlow to="/next" animate="hover" title="Live captions">
        <p>Words appear as they are spoken.</p>
    </UiCardGlow>
    <!-- #endregion to -->
    <!-- #region current: the open page -->
    <UiCardGlow href="#archive" animate="active" current title="Ask the archive">
        <p>The page you are on.</p>
    </UiCardGlow>
    <!-- #endregion current -->
    <!-- #region disabled -->
    <UiCardGlow href="#early" animate="hover" disabled title="Early access">
        <p>Not open yet.</p>
    </UiCardGlow>
    <!-- #endregion disabled -->
</template>
