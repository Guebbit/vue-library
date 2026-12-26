<script setup lang="ts">
import { UiProgressCircularCss } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiProgressCircularCss :value="50" label="Loading progress" color="brand" />
    <!-- #endregion default -->
    <!-- #region numberless -->
    <UiProgressCircularCss :value="25" display="numberless" label="Upload progress" color="brand" />
    <!-- #endregion numberless -->
    <!-- #region simplified -->
    <UiProgressCircularCss :value="75" display="simplified" label="Disk space used" color="brand" />
    <!-- #endregion simplified -->
    <!-- #region sized -->
    <UiProgressCircularCss
        :value="100"
        :vars="{ size: '7rem' }"
        label="Profile completed"
        color="brand"
    />
    <!-- #endregion sized -->
    <!-- #region thin -->
    <UiProgressCircularCss
        :value="70"
        :vars="{ thickness: '4%' }"
        label="Storage used"
        color="brand"
    />
    <!-- #endregion thin -->
    <!-- #region engaged -->
    <UiProgressCircularCss :value="60" animate="hover" label="Download progress" color="brand" />
    <!-- #endregion engaged -->
    <!-- #region disabled -->
    <UiProgressCircularCss :value="60" disabled label="Sync paused" color="brand" />
    <!-- #endregion disabled -->
    <!-- #region indeterminate -->
    <UiProgressCircularCss :vars="{ size: '3rem' }" label="Loading" color="brand" />
    <!-- #endregion indeterminate -->
</template>
