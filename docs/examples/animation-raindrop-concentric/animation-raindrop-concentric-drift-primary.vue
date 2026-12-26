<script setup lang="ts">
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region drift -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 420px">
        <UiAnimationRaindropConcentric
            color="brand"
            pattern="drift"
            animate="always"
            style="top: 50%; left: 50%"
        />
    </div>
    <!-- #endregion drift -->
</template>
