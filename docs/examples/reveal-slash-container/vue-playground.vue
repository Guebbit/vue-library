<script setup lang="ts">
import { UiRevealSlashContainer, type UiRevealSlashContainerProps } from '@guebbit/vue-ui';

defineProps<{ values: UiRevealSlashContainerProps }>();
</script>

<template>
    <div class="custom-css-container">
        <UiRevealSlashContainer v-bind="values" />
    </div>
</template>

<style>
.custom-css-container {
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
    z-index: 1;
    width: 100%;
    min-height: 260px;
    text-decoration: none;
    background: url('/art/panel-bento-dunes.svg') center / cover;
}
</style>
