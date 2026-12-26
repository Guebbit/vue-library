<script setup lang="ts">
import { UiCardGlow, type UiCardGlowProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardGlowProps }>();
</script>

<template>
    <UiCardGlow v-bind="values">
        <p>Words appear as they are spoken.</p>
    </UiCardGlow>
</template>
