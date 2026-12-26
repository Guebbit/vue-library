<script setup lang="ts">
import { UiCardCountdownUnit } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region plain -->
    <UiCardCountdownUnit unit="hours" :value="10" variant="plain" animate="hover" />
    <!-- #endregion plain -->
    <!-- #region transparent -->
    <UiCardCountdownUnit unit="hours" :value="10" variant="transparent" animate="hover" />
    <!-- #endregion transparent -->
    <!-- #region flat -->
    <UiCardCountdownUnit unit="hours" :value="10" elevation="flat" animate="hover" />
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiCardCountdownUnit unit="hours" :value="10" elevation="elevated" animate="hover" />
    <!-- #endregion elevated -->
    <!-- #region rounded -->
    <UiCardCountdownUnit unit="hours" :value="10" shape="rounded" animate="hover" />
    <!-- #endregion rounded -->
</template>
