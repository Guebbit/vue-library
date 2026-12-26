<script setup lang="ts">
import { UiCardBook } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always: turned from the start -->
    <UiCardBook
        title="Red Dunes"
        :image="{ src: '/art/panel-wall-dunes.svg', alt: '' }"
        animate="always"
        style="width: 150px"
        :vars="{ 'image-aspect-ratio': '2 / 3', padding: '14px', 'spine-width': '36px' }"
    />
    <!-- #endregion always -->
</template>
