<script setup lang="ts">
import { UiButtonParallelogram } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiButtonParallelogram animate="always" ends="always"> Always </UiButtonParallelogram>
    <!-- #endregion always -->
    <!-- #region ends-alone -->
    <UiButtonParallelogram color="brand" ends="always"> Ends alone </UiButtonParallelogram>
    <!-- #endregion ends-alone -->
</template>
