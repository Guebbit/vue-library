<script setup lang="ts">
import { UiCardInfoHover } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region card -->
    <UiCardInfoHover animate="hover" title="Sail" label="Sail" style="height: 260px">
        <p>Small boats, four seats. The skipper is included.</p>
    </UiCardInfoHover>
    <!-- #endregion card -->
    <!-- #region text -->
    <UiCardInfoHover
        animate="hover"
        title="Climb"
        label="About climbing"
        scrollable
        style="width: 280px; max-width: 100%; height: 260px"
    >
        <p v-for="day in 7" :key="day">
            Day {{ day }}: easy paths and steep ones, each with a guide, and a hut for the night.
        </p>
    </UiCardInfoHover>
    <!-- #endregion text -->
</template>
