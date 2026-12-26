<script setup lang="ts">
import { UiButtonParallelogram } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonParallelogram color="brand" animate="hover"> Lorem Ipsum </UiButtonParallelogram>
    <!-- #endregion default -->
    <!-- #region focus -->
    <UiButtonParallelogram color="brand" animate="hover" ends="hover">
        Focus
    </UiButtonParallelogram>
    <!-- #endregion focus -->
    <!-- #region active -->
    <UiButtonParallelogram color="brand" animate="active" ends="active" pressed>
        Active
    </UiButtonParallelogram>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiButtonParallelogram color="brand" animate="hover" ends="hover" disabled>
        Disabled
    </UiButtonParallelogram>
    <!-- #endregion disabled -->
    <!-- #region link -->
    <UiButtonParallelogram href="#" color="brand" animate="hover"> Link </UiButtonParallelogram>
    <!-- #endregion link -->
</template>
