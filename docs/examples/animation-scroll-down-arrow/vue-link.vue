<script setup lang="ts">
import { UiAnimationScrollDownArrow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region to -->
    <UiAnimationScrollDownArrow to="/story#next" animate="hover"
        >The story</UiAnimationScrollDownArrow
    >
    <UiAnimationScrollDownArrow to="/other" animate="hover" disabled
        >Not yet</UiAnimationScrollDownArrow
    >
    <div>
        Address: <output aria-label="Address">{{ $route.fullPath }}</output>
    </div>
    <!-- #endregion to -->
</template>
