<script setup lang="ts">
import {
    revealAdvancingMoonHostClass,
    UiRevealAdvancingMoon,
    type UiRevealAdvancingMoonProps
} from '@guebbit/vue-ui';

defineProps<{ values: UiRevealAdvancingMoonProps }>();
</script>

<template>
    <div
        :class="revealAdvancingMoonHostClass({ animate: 'hover' })"
        style="
            display: flex;
            justify-content: center;
            align-items: center;
            width: 100%;
            overflow: hidden;
        "
    >
        <UiRevealAdvancingMoon v-bind="values" />
    </div>
</template>
