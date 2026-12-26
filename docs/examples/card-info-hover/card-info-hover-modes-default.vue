<script setup lang="ts">
import { UiCardInfoHover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region on-active -->
    <UiCardInfoHover
        animate="active"
        active
        title="Lorem Ipsum"
        :heading-level="4"
        style="height: 300px"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor
        </p>
    </UiCardInfoHover>
    <!-- #endregion on-active -->
    <!-- #region always-open -->
    <UiCardInfoHover animate="always" title="Lorem Ipsum" :heading-level="4" style="height: 300px">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor
        </p>
    </UiCardInfoHover>
    <!-- #endregion always-open -->
    <!-- #region disabled -->
    <UiCardInfoHover
        animate="hover"
        disabled
        title="Lorem Ipsum"
        :heading-level="4"
        style="height: 300px"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor
        </p>
    </UiCardInfoHover>
    <!-- #endregion disabled -->
    <!-- #region icon-size -->
    <UiCardInfoHover
        animate="hover"
        title="Lorem Ipsum"
        :heading-level="4"
        :vars="{ 'icon-size': '64px' }"
        style="height: 240px"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor</p>
    </UiCardInfoHover>
    <!-- #endregion icon-size -->
</template>
