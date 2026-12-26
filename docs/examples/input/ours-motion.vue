<script setup lang="ts">
import { UiInput } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiInput label="Always engaged" model-value="Always" variant="tonal" animate="always" />
    <!-- #endregion always -->
    <!-- #region active -->
    <UiInput
        label="Engaged by active"
        model-value="Active"
        variant="tonal"
        animate="active"
        active
    />
    <!-- #endregion active -->
</template>
