<script setup lang="ts">
import { UiCardEventLite, type UiCardEventLiteProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardEventLiteProps }>();
</script>

<template>
    <UiCardEventLite v-bind="values">
        <p>19:00 to 23:00</p>
        <p>Old harbour, pier 3</p>
    </UiCardEventLite>
</template>
