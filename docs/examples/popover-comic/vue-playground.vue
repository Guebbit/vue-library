<script setup lang="ts">
import { UiButton, UiPopoverComic, type UiPopoverComicProps } from '@guebbit/vue-ui';
defineProps<{ values: UiPopoverComicProps }>();
</script>

<template>
    <div style="display: grid; justify-items: center">
        <UiPopoverComic v-bind="values" id="comic-playground">
            <p>Your order left the harbour at noon.</p>
        </UiPopoverComic>
        <UiButton popovertarget="comic-playground">Follow it</UiButton>
    </div>
</template>
