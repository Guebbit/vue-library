<script setup lang="ts">
import {
    animationTrapezoidHostClass,
    UiAnimationTrapezoid,
    type UiAnimationTrapezoidProps,
    UiButton
} from '@guebbit/vue-ui';

defineProps<{ values: UiAnimationTrapezoidProps }>();
</script>

<template>
    <UiButton
        color="primary"
        elevation="flat"
        animate="hover"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <UiAnimationTrapezoid v-bind="values" />
        Send message
    </UiButton>
</template>
