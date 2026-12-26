<script setup lang="ts">
import { UiText } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region icon-svg -->
    <UiText column animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
        </template>
        Lorem Ipsum Sit Dolor Amet
    </UiText>
    <!-- #endregion icon-svg -->
    <!-- #region icon-text -->
    <UiText column animate="hover" :vars="{ gap: '1em' }">
        <template #icon>IMG</template>
        Lorem Ipsum
    </UiText>
    <!-- #endregion icon-text -->
    <!-- #region icon-image -->
    <UiText column animate="hover" :vars="{ gap: '1em' }">
        <template #icon>
            <img alt="" src="https://placedog.net/50/50" width="50" height="50" />
        </template>
        Lorem Ipsum
    </UiText>
    <!-- #endregion icon-image -->
    <!-- #region long-icon-svg -->
    <UiText column animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
            </svg>
        </template>
        <span>
            <b>Lorem Ipsum</b><br />
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </span>
    </UiText>
    <!-- #endregion long-icon-svg -->
    <!-- #region long-icon-text -->
    <UiText column animate="hover" :vars="{ gap: '1em' }">
        <template #icon>IMG</template>
        <span>
            <b>Lorem Ipsum</b><br />
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </span>
    </UiText>
    <!-- #endregion long-icon-text -->
    <!-- #region long-icon-image -->
    <UiText column animate="hover" :vars="{ gap: '1em' }">
        <template #icon>
            <img alt="" src="https://placedog.net/50/50" width="50" height="50" />
        </template>
        <span>
            <b>Lorem Ipsum</b><br />
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </span>
    </UiText>
    <!-- #endregion long-icon-image -->
</template>
