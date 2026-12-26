<script setup lang="ts">
import { UiButtonParallelogram } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region race -->
    <UiButtonParallelogram animate="hover" ends="hover" style="font-size: 1.6em">
        Start the race
    </UiButtonParallelogram>
    <!-- #endregion race -->
    <!-- #region steep -->
    <UiButtonParallelogram
        animate="hover"
        ends="hover"
        :vars="{ tilt: '30deg', 'active-tilt': '-30deg' }"
        style="font-size: 1.6em"
    >
        Full speed
    </UiButtonParallelogram>
    <!-- #endregion steep -->
</template>
