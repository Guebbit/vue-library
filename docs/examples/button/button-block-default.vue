<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButton block animate="hover"> CONTINUE </UiButton>
    <!-- #endregion default -->
    <!-- #region icon -->
    <UiButton block variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        ADD TO CART
    </UiButton>
    <!-- #endregion icon -->
</template>
