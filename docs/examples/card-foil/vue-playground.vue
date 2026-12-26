<script setup lang="ts">
import { UiCardFoil, type UiCardFoilProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardFoilProps }>();
</script>

<template>
    <UiCardFoil v-bind="values">
        <template #emblem>I</template>
    </UiCardFoil>
</template>
