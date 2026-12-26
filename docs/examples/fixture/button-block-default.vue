<script setup lang="ts">
import { UiFixture } from '../../../src/internal/fixture/UiFixture';
</script>

<template>
    <!-- #region default -->
    <UiFixture block animate="hover"> CONTINUE </UiFixture>
    <!-- #endregion default -->
    <!-- #region icon -->
    <UiFixture block variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        ADD TO CART
    </UiFixture>
    <!-- #endregion icon -->
</template>
