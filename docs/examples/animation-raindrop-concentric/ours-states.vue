<script setup lang="ts">
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region hover -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            animate="hover"
            style="top: 50%; left: 50%"
            :vars="{ size: '40px', duration: '4s' }"
        />
    </div>
    <!-- #endregion hover -->
    <!-- #region active -->
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            animate="active"
            active
            style="top: 50%; left: 50%"
            :vars="{ size: '40px', duration: '4s' }"
        />
    </div>
    <!-- #endregion active -->
</template>
