<script setup lang="ts">
import { UiText } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region squeeze-svg -->
    <UiText squeeze animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
        </template>
        Squeeze me
    </UiText>
    <!-- #endregion squeeze-svg -->
    <!-- #region squeeze-text -->
    <UiText squeeze animate="hover">
        <template #icon>IMG</template>
        Squeeze me
    </UiText>
    <!-- #endregion squeeze-text -->
    <!-- #region squeeze-image -->
    <UiText squeeze animate="hover">
        <template #icon>
            <img alt="" src="https://placedog.net/50/50" width="50" height="50" />
        </template>
        Squeeze me
    </UiText>
    <!-- #endregion squeeze-image -->
</template>
