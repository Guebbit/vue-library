<script setup lang="ts">
import { UiAnimationRotatingSquares } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiAnimationRotatingSquares label="Loading" />
    <!-- #endregion default -->
    <!-- #region size-and-frame -->
    <UiAnimationRotatingSquares label="Loading" :vars="{ size: '80px', 'border-width': '10px' }" />
    <!-- #endregion size-and-frame -->
    <!-- #region solid -->
    <UiAnimationRotatingSquares
        label="Loading"
        :vars="{ size: '80px', 'main-background': 'transparent' }"
    />
    <!-- #endregion solid -->
    <!-- #region beside-a-word -->
    <div style="display: flex; align-items: center; gap: 8px">
        <UiAnimationRotatingSquares :vars="{ size: '48px' }" />
        <span>Loading the timetable…</span>
    </div>
    <!-- #endregion beside-a-word -->
    <!-- #region disabled -->
    <UiAnimationRotatingSquares disabled :vars="{ size: '80px' }" />
    <!-- #endregion disabled -->
</template>
