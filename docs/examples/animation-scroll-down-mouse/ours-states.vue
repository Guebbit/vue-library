<script setup lang="ts">
import { UiAnimationScrollDownMouse } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active -->
    <UiAnimationScrollDownMouse href="#next-section" animate="active" active label="Scroll down" />
    <UiAnimationScrollDownMouse href="#next-section" animate="active" label="Scroll down" />
    <!-- #endregion active -->
    <!-- #region once -->
    <UiAnimationScrollDownMouse href="#next-section" animate="once" label="Scroll down" />
    <!-- #endregion once -->
</template>
