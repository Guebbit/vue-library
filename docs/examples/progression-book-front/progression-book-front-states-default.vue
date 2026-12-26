<script setup lang="ts">
import { UiProgressionBookFront } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region once -->
    <UiProgressionBookFront animate="once" label="Loading" />
    <!-- #endregion once -->
    <!-- #region on-hover: hover -->
    <UiProgressionBookFront animate="hover" />
    <!-- #endregion on-hover -->
    <!-- #region on-active: active -->
    <UiProgressionBookFront animate="active" active label="Loading" />
    <!-- #endregion on-active -->
    <!-- #region disabled -->
    <UiProgressionBookFront disabled />
    <!-- #endregion disabled -->
</template>
