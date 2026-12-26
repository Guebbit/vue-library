<script setup lang="ts">
import { UiCard, UiCardImageHover } from '@guebbit/vue-ui';
</script>

<template>
    <UiCardImageHover
        height="380px"
        :image="{ src: '/art/panel-wall-grove.svg', alt: '' }"
        animate="hover"
        :focusable="false"
    >
        <UiCard title="Round trees">
            <p>Two of them turn orange a week before the others.</p>
            <p><a href="#grove" style="color: inherit">Walk there</a></p>
        </UiCard>
    </UiCardImageHover>
</template>
