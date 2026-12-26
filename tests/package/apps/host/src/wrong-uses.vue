<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui/button';
</script>

<template>
    <!-- Never loaded, only compiled: a wrong use that passes is an error here. -->

    <!-- @vue-expect-error the word is `outlined` -->
    <UiHighlightLine :as="UiButton" position="bottom" variant="outline">Save</UiHighlightLine>

    <!-- @vue-expect-error a line needs a position -->
    <UiHighlightLine :as="UiButton">Save</UiHighlightLine>
</template>
