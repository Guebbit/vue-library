<script setup lang="ts">
import { UiButton, UiPanelAction } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region right -->
    <UiPanelAction
        overlay
        actions-placement="right"
        title="LOREM IPSUM SIT DOLOR AMET"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        :image="{ src: 'https://placedog.net/1000/1000', alt: '' }"
    >
        <template #actions>
            <UiButton animate="hover">Lorem</UiButton>
            <UiButton animate="hover" style="--main-color: 255 152 0; --on-main-color: 0 0 0"
                >Ipsum</UiButton
            >
        </template>
    </UiPanelAction>
    <!-- #endregion right -->
    <!-- #region left -->
    <UiPanelAction
        overlay
        actions-placement="left"
        title="LOREM IPSUM SIT DOLOR AMET"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        :image="{ src: 'https://placedog.net/1000/1000', alt: '' }"
    >
        <template #actions>
            <UiButton animate="hover">Lorem</UiButton>
            <UiButton animate="hover" style="--main-color: 255 152 0; --on-main-color: 0 0 0"
                >Ipsum</UiButton
            >
        </template>
    </UiPanelAction>
    <!-- #endregion left -->
</template>
