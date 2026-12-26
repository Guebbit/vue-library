<script setup lang="ts">
import { UiCardDiorama, type UiCardDioramaProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardDioramaProps }>();
</script>

<template>
    <UiCardDiorama v-bind="values" style="max-width: 420px" />
</template>
