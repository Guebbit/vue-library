<script setup lang="ts">
import { UiHighlightPopup, type UiHighlightPopupProps } from '@guebbit/vue-ui';

defineProps<{ values: UiHighlightPopupProps }>();
</script>

<template>
    <UiHighlightPopup v-bind="values">The coast</UiHighlightPopup>
</template>
