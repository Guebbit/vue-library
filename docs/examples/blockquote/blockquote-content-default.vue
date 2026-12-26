<script setup lang="ts">
import { UiBlockquote } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region long -->
    <UiBlockquote border="left" quotes="both" cite="Antoine de Saint-Exupéry" animate="hover">
        Perfection is achieved, not when there is nothing more to add, but when there is nothing
        left to take away.
    </UiBlockquote>
    <!-- #endregion long -->
    <!-- #region bare -->
    <UiBlockquote border="left" animate="hover">
        No cite here, and one very long word:
        Donaudampfschifffahrtsgesellschaftskapitänswitwenrente.
    </UiBlockquote>
    <!-- #endregion bare -->
</template>
