<script setup lang="ts">
import { UiButtonCyberpunk } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonCyberpunk flicker-text="test toast" animate="hover"> Lorem Ipsum </UiButtonCyberpunk>
    <!-- #endregion default -->
    <!-- #region link -->
    <UiButtonCyberpunk href="#" flicker-text="open" animate="hover"> Link </UiButtonCyberpunk>
    <!-- #endregion link -->
    <!-- #region second-color -->
    <UiButtonCyberpunk flicker-text="strip" animate="hover" :vars="{ 'border-color': '255 0 60' }">
        Red strip
    </UiButtonCyberpunk>
    <!-- #endregion second-color -->
    <!-- #region long-text -->
    <UiButtonCyberpunk flicker-text="a long label wraps" animate="hover">
        A long label wraps onto more lines
    </UiButtonCyberpunk>
    <!-- #endregion long-text -->
    <!-- #region sm -->
    <UiButtonCyberpunk size="sm" flicker-text="small" animate="hover"> Small </UiButtonCyberpunk>
    <!-- #endregion sm -->
    <!-- #region disabled -->
    <UiButtonCyberpunk flicker-text="disabled" animate="hover" disabled>
        Disabled
    </UiButtonCyberpunk>
    <!-- #endregion disabled -->
</template>
