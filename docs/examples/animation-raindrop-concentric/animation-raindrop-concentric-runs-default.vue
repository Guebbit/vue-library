<script setup lang="ts">
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region loop -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            animate="always"
            :vars="{ size: '40px', duration: '4s' }"
            style="top: 50%; left: 50%"
        />
    </div>
    <!-- #endregion loop -->
    <!-- #region irregular -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            pattern="irregular"
            animate="always"
            :vars="{ size: '40px', duration: '4s' }"
            style="top: 50%; left: 50%"
        />
    </div>
    <!-- #endregion irregular -->
    <!-- #region once -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            animate="once"
            :vars="{ size: '40px', duration: '4s' }"
            style="top: 50%; left: 50%"
        />
    </div>
    <!-- #endregion once -->
</template>
