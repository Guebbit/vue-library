<script setup lang="ts">
import { UiButton, UiPanelAction } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region centered -->
    <UiPanelAction
        overlay
        placement="center"
        title="In the middle of the picture"
        text="Title, text and actions stay one column, and each is centred."
        :image="{ src: 'https://placedog.net/1000/1000', alt: '' }"
        style="min-height: 320px"
    >
        <template #actions>
            <UiButton animate="hover">Lorem</UiButton>
            <UiButton animate="hover" style="--main-color: 255 152 0; --on-main-color: 0 0 0"
                >Ipsum</UiButton
            >
        </template>
    </UiPanelAction>
    <!-- #endregion centered -->
    <!-- #region bottom -->
    <UiPanelAction
        overlay="gradient"
        placement="bottom"
        title="The hero of a page"
        text="The picture stays clear: only its foot goes dark, under the text."
        :image="{ src: 'https://placedog.net/1000/1000', alt: '' }"
        style="min-height: 420px"
    >
        <template #actions>
            <UiButton animate="hover">Lorem</UiButton>
            <UiButton animate="hover" style="--main-color: 255 152 0; --on-main-color: 0 0 0"
                >Ipsum</UiButton
            >
        </template>
    </UiPanelAction>
    <!-- #endregion bottom -->
</template>
