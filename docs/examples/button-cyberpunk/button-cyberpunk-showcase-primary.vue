<script setup lang="ts">
import { UiButtonCyberpunk } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region enter -->
    <UiButtonCyberpunk color="brand" flicker-text="no signal" animate="hover">
        Enter city
    </UiButtonCyberpunk>
    <!-- #endregion enter -->
    <!-- #region acid -->
    <UiButtonCyberpunk
        color="brand"
        flicker-text="denied"
        animate="hover"
        :vars="{
            'main-color': '252 238 10',
            'on-main-color': '0 0 0',
            'active-main-color': '252 238 10',
            'active-on-main-color': '0 0 0',
            'border-color': '0 200 220'
        }"
    >
        Jack in
    </UiButtonCyberpunk>
    <!-- #endregion acid -->
</template>
