<script setup lang="ts">
import { UiCard, UiCardImageHover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region grove -->
    <UiCardImageHover
        height="380px"
        :image="{ src: '/art/panel-wall-grove.svg', alt: '' }"
        color="brand"
        animate="hover"
    >
        <UiCard title="Round trees">
            <p class="card-subtitle">A hill in October</p>
            <p>Two of them turn orange a week before the others. Nobody knows why.</p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion grove -->
    <!-- #region field -->
    <UiCardImageHover
        height="380px"
        :image="{ src: '/art/panel-wall-field.svg', alt: '' }"
        color="brand"
        animate="hover"
    >
        <UiCard title="The striped field">
            <p class="card-subtitle">Seen from the mill</p>
            <p>Wheat, clover and lavender, side by side. The colours last until August.</p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion field -->
</template>
