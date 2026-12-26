<script setup lang="ts">
import { UiProgressCircularCss } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiProgressCircularCss :value="50" label="Loading progress" />
    <!-- #endregion default -->
    <!-- #region numberless -->
    <UiProgressCircularCss :value="25" display="numberless" label="Upload progress" />
    <!-- #endregion numberless -->
    <!-- #region simplified -->
    <UiProgressCircularCss :value="75" display="simplified" label="Disk space used" />
    <!-- #endregion simplified -->
    <!-- #region sized -->
    <UiProgressCircularCss :value="100" :vars="{ size: '7rem' }" label="Profile completed" />
    <!-- #endregion sized -->
    <!-- #region thin -->
    <UiProgressCircularCss :value="70" :vars="{ thickness: '4%' }" label="Storage used" />
    <!-- #endregion thin -->
    <!-- #region engaged -->
    <UiProgressCircularCss
        :value="60"
        animate="hover"
        :vars="{ 'active-main-color': '255 152 0' }"
        label="Download progress"
    />
    <!-- #endregion engaged -->
    <!-- #region disabled -->
    <UiProgressCircularCss :value="60" disabled label="Sync paused" />
    <!-- #endregion disabled -->
    <!-- #region indeterminate -->
    <UiProgressCircularCss :vars="{ size: '3rem' }" label="Loading" />
    <!-- #endregion indeterminate -->
</template>
