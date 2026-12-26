<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui/button';
import '@guebbit/css-ui/dist/atoms/button.css';
</script>

<template>
    <UiHighlightLine :as="UiButton" position="bottom" animate="hover">
        Save the changes
    </UiHighlightLine>
</template>
