<script setup lang="ts">
import { UiList, UiListItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region shadow -->
    <UiList elevation="elevated" animate="hover" :vars="{ margin: '1em' }">
        <UiListItem href="#">Lorem ipsum dolor sit amet</UiListItem>
        <UiListItem href="#">Consectetur adipiscing elit</UiListItem>
    </UiList>
    <!-- #endregion shadow -->
    <!-- #region shadow-colours -->
    <UiList
        elevation="elevated"
        animate="hover"
        :vars="{ margin: '1em' }"
        style="--shadow-color: 0 255 0; --active-shadow-color: 255 0 0"
    >
        <UiListItem href="#">Lorem ipsum dolor sit amet</UiListItem>
        <UiListItem href="#">Consectetur adipiscing elit</UiListItem>
    </UiList>
    <!-- #endregion shadow-colours -->
</template>
