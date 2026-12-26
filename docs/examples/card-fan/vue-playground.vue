<script setup lang="ts">
import { UiCardFan, type UiCardFanProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardFanProps }>();
</script>

<template>
    <UiCardFan v-bind="values" />
</template>
