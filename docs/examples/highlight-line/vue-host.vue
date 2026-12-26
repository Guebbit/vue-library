<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiHighlightLine } from '@guebbit/vue-ui';

const presses = ref(0);
</script>

<template>
    <!-- #region button -->
    <UiHighlightLine :as="UiButton" position="bottom" animate="hover" @click="presses += 1"
        >Press</UiHighlightLine
    >
    <div>
        Presses: <output aria-label="Presses">{{ presses }}</output>
    </div>
    <!-- #endregion button -->
    <!-- #region disabled -->
    <UiHighlightLine :as="UiButton" position="bottom" animate="hover" disabled @click="presses += 1"
        >Sold out</UiHighlightLine
    >
    <div>
        Presses: <output aria-label="Presses">{{ presses }}</output>
    </div>
    <!-- #endregion disabled -->
    <!-- #region link -->
    <UiHighlightLine :as="UiButton" href="#host" position="bottom" animate="hover"
        >A place on this page</UiHighlightLine
    >
    <!-- #endregion link -->
</template>
