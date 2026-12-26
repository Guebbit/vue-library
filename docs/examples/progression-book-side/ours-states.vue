<script setup lang="ts">
import { UiProgressionBookSide } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active -->
    <UiProgressionBookSide animate="active" active label="Loading" :vars="{ size: '120px' }" />
    <!-- #endregion active -->
    <!-- #region once -->
    <UiProgressionBookSide animate="once" :vars="{ size: '120px' }" />
    <!-- #endregion once -->
    <!-- #region disabled -->
    <UiProgressionBookSide disabled :vars="{ size: '120px' }" />
    <!-- #endregion disabled -->
</template>
