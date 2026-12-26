<script setup lang="ts">
import { UiCardInfoHover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region sail -->
    <UiCardInfoHover color="brand" animate="hover" title="Sail" style="height: 260px">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 2v13H3ZM13 5l7 10h-7ZM2 17h20l-3 5H5Z" />
            </svg>
        </template>
        <p>Small boats, four seats. The skipper is included.</p>
    </UiCardInfoHover>
    <!-- #endregion sail -->
    <!-- #region climb -->
    <UiCardInfoHover color="brand" animate="hover" title="Climb" style="height: 260px">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M1 20 9 6l4.5 7.5L16 10l7 10Z" />
            </svg>
        </template>
        <p>Easy paths and steep ones, each with a guide.</p>
    </UiCardInfoHover>
    <!-- #endregion climb -->
    <!-- #region grow -->
    <UiCardInfoHover color="brand" animate="hover" title="Grow" style="height: 260px">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 20C3 9 9 3 21 3c0 12-6 18-14 16L5.5 22 4 21l8-10Z" />
            </svg>
        </template>
        <p>A garden bed for a season, with tools and seeds.</p>
    </UiCardInfoHover>
    <!-- #endregion grow -->
</template>
