<script setup lang="ts">
import { UiHighlightBorder } from '@guebbit/vue-ui';
</script>

<template>
    <UiHighlightBorder
        :lines="['top', 'bottom']"
        reverse="bottom"
        animate="hover"
        disabled
        role="group"
        aria-disabled="true"
    >
        Not available
    </UiHighlightBorder>
</template>
