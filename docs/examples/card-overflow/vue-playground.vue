<script setup lang="ts">
import { UiButton, UiCardOverflow, type UiCardOverflowProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardOverflowProps }>();
</script>

<template>
    <UiCardOverflow v-bind="values" style="margin-block: 110px">
        <p>A thousand metres down there is no wind.</p>
        <UiButton>Dive in</UiButton>
    </UiCardOverflow>
</template>
