<script setup lang="ts">
import { UiCardFoil } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region to: a route -->
    <UiCardFoil
        title="Lunar Moth"
        :image="{ src: '/art/card-foil-moth.svg', alt: 'A pale green moth before a full moon' }"
        to="/moths"
        animate="hover"
    />
    <!-- #endregion to -->
    <!-- #region current: the open page -->
    <UiCardFoil
        title="Twin Koi"
        :image="{ src: '/art/card-foil-koi.svg', alt: 'Two koi circling in a pond' }"
        to="/koi"
        current
        animate="active"
    />
    <!-- #endregion current -->
</template>
