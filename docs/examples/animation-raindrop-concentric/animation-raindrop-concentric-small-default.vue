<script setup lang="ts">
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            animate="always"
            :vars="{ size: '40px', duration: '4s' }"
            style="top: 50%; left: 50%"
        />
    </div>
    <!-- #endregion default -->
    <!-- #region still -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            :vars="{ size: '40px', duration: '4s' }"
            style="top: 50%; left: 50%"
        />
    </div>
    <!-- #endregion still -->
    <!-- #region disabled -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            animate="always"
            disabled
            :vars="{ size: '40px', duration: '4s' }"
            style="top: 50%; left: 50%"
        />
    </div>
    <!-- #endregion disabled -->
</template>
