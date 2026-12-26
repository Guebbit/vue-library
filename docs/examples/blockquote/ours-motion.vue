<script setup lang="ts">
import { UiBlockquote } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiBlockquote border="left" cite="Carl Sandburg" animate="always" color="brand">
        The fog comes on little cat feet.
    </UiBlockquote>
    <!-- #endregion always -->
    <!-- #region active -->
    <UiBlockquote cite="Carl Sandburg" cite-tag animate="active" active color="brand">
        The fog comes on little cat feet.
    </UiBlockquote>
    <!-- #endregion active -->
</template>
