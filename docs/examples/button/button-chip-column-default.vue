<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region icon-svg -->
    <UiButton chip column variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Lorem Ipsum Sit Dolor Amet
    </UiButton>
    <!-- #endregion icon-svg -->
    <!-- #region icon-text -->
    <UiButton chip column variant="tonal" animate="hover">
        <template #icon> IMG </template>
        Lorem Ipsum
    </UiButton>
    <!-- #endregion icon-text -->
    <!-- #region icon-image -->
    <UiButton chip column variant="tonal" animate="hover">
        <img alt="" class="button-image" src="https://placedog.net/50/50" />
        Lorem Ipsum
    </UiButton>
    <!-- #endregion icon-image -->
    <!-- #region long-icon-svg -->
    <UiButton chip column variant="tonal" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <span>
            <b>Lorem Ipsum</b><br />
            lorem ipsum sit dolor lorem ipsum sit dolor
        </span>
    </UiButton>
    <!-- #endregion long-icon-svg -->
</template>
