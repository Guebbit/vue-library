<script setup lang="ts">
import { UiButton, UiPanelAction } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region image -->
    <UiPanelAction
        size-from-media
        overlay="gradient"
        placement="bottom"
        title="As tall as the picture"
        text="No height is set."
        :image="{ src: '/art/panel-strips-golden.svg', alt: '' }"
    >
        <template #actions>
            <UiButton animate="hover">Reserve</UiButton>
        </template>
    </UiPanelAction>
    <!-- #endregion image -->
</template>
