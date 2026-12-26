<script setup lang="ts">
import { UiAnimationRotatingSquares } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region hover -->
    <UiAnimationRotatingSquares animate="hover" label="Loading" :vars="{ size: '80px' }" />
    <!-- #endregion hover -->
    <!-- #region active -->
    <UiAnimationRotatingSquares animate="active" active label="Loading" :vars="{ size: '80px' }" />
    <!-- #endregion active -->
    <!-- #region once -->
    <UiAnimationRotatingSquares animate="once" label="Loading" :vars="{ size: '80px' }" />
    <!-- #endregion once -->
</template>
