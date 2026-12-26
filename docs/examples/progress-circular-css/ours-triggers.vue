<script setup lang="ts">
import { UiProgressCircularCss } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: while active -->
    <UiProgressCircularCss
        :value="60"
        animate="active"
        active
        color="brand"
        :vars="{ size: '7rem' }"
        label="Upload"
    />
    <!-- #endregion active -->
    <!-- #region always -->
    <UiProgressCircularCss
        :value="60"
        animate="always"
        color="brand"
        :vars="{ size: '7rem' }"
        label="Download"
    />
    <!-- #endregion always -->
    <!-- #region once: one turn -->
    <UiProgressCircularCss :vars="{ size: '3rem' }" animate="once" color="brand" label="Checking" />
    <!-- #endregion once -->
    <!-- #region stopped: waits for active -->
    <UiProgressCircularCss
        :vars="{ size: '3rem' }"
        animate="active"
        color="brand"
        label="Waiting"
    />
    <!-- #endregion stopped -->
</template>
