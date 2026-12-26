<script setup lang="ts">
import { UiButtonParallelogram } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonParallelogram animate="hover"> Lorem Ipsum </UiButtonParallelogram>
    <!-- #endregion default -->
    <!-- #region focus -->
    <UiButtonParallelogram animate="hover" ends="hover"> Focus </UiButtonParallelogram>
    <!-- #endregion focus -->
    <!-- #region active -->
    <UiButtonParallelogram animate="active" ends="active" pressed> Active </UiButtonParallelogram>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiButtonParallelogram animate="hover" ends="hover" disabled> Disabled </UiButtonParallelogram>
    <!-- #endregion disabled -->
    <!-- #region link -->
    <UiButtonParallelogram href="#" animate="hover"> Link </UiButtonParallelogram>
    <!-- #endregion link -->
</template>
