<script setup lang="ts">
import {
    UiAnimationRaindropConcentric,
    type UiAnimationRaindropConcentricProps
} from '@guebbit/vue-ui';

defineProps<{ values: UiAnimationRaindropConcentricProps }>();
</script>

<template>
    <div style="position: relative; overflow: hidden; height: 260px">
        <UiAnimationRaindropConcentric v-bind="values" style="top: 50%; left: 50%" />
    </div>
</template>
