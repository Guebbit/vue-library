<script setup lang="ts">
import { UiHighlightLine } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region to -->
    <UiHighlightLine to="/shop" position="bottom" animate="hover" style="color: inherit"
        >Shop</UiHighlightLine
    >
    <div>
        Address: <output aria-label="Address">{{ $route.path }}</output>
    </div>
    <!-- #endregion to -->
    <!-- #region disabled -->
    <UiHighlightLine to="/visit" position="bottom" animate="hover" disabled style="color: inherit"
        >Visit</UiHighlightLine
    >
    <div>
        Address: <output aria-label="Address">{{ $route.path }}</output>
    </div>
    <!-- #endregion disabled -->
</template>
