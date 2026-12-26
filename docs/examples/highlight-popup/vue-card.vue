<script setup lang="ts">
import { UiCard, UiHighlightPopup } from '@guebbit/vue-ui';
</script>

<template>
    <UiHighlightPopup
        :as="UiCard"
        href="#coast"
        title="The coast"
        color="brand"
        motion="fill"
        invert
        animate="hover"
    >
        <p>Six days on foot, from bay to bay.</p>
    </UiHighlightPopup>
</template>
