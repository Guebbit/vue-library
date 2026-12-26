<script setup lang="ts">
import { UiCardInfoHover, type UiCardInfoHoverProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardInfoHoverProps }>();
</script>

<template>
    <UiCardInfoHover v-bind="values" style="height: 260px">
        <p>Small boats, four seats. The skipper is included.</p>
    </UiCardInfoHover>
</template>
