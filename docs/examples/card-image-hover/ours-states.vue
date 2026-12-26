<script setup lang="ts">
import { UiCard, UiCardImageHover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region open: kept open -->
    <UiCardImageHover height="380px" :image="{ src: '/art/panel-wall-grove.svg', alt: '' }" open>
        <UiCard title="Round trees">
            <p>Two of them turn orange a week before the others.</p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion open -->
    <!-- #region active: selected -->
    <UiCardImageHover
        height="380px"
        :image="{ src: '/art/panel-wall-grove.svg', alt: '' }"
        animate="active"
        active
    >
        <UiCard title="Round trees">
            <p>Two of them turn orange a week before the others.</p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiCardImageHover
        height="380px"
        :image="{ src: '/art/panel-wall-grove.svg', alt: '' }"
        animate="hover"
        disabled
    >
        <UiCard title="Round trees">
            <p>Two of them turn orange a week before the others.</p>
        </UiCard>
    </UiCardImageHover>
    <!-- #endregion disabled -->
</template>
