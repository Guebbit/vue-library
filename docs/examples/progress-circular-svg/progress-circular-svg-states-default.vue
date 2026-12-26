<script setup lang="ts">
import { UiProgressCircularSvg } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region rest -->
    <UiProgressCircularSvg :value="60" label="Upload" />
    <!-- #endregion rest -->
    <!-- #region hover -->
    <UiProgressCircularSvg :value="60" label="Upload" animate="hover" />
    <!-- #endregion hover -->
    <!-- #region active -->
    <UiProgressCircularSvg :value="60" label="Upload" animate="active" active />
    <!-- #endregion active -->
    <!-- #region always-active: always -->
    <UiProgressCircularSvg :value="60" label="Upload" animate="always" />
    <!-- #endregion always-active -->
    <!-- #region disabled -->
    <UiProgressCircularSvg
        :value="60"
        label="Upload"
        animate="hover"
        disabled
        aria-disabled="true"
    />
    <!-- #endregion disabled -->
</template>
