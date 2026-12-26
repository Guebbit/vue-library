<script setup lang="ts">
/** The types of `UiButtonExpressive` in a template. Compiled by `npm run type-check`, never run. */
import { UiButtonExpressive, type UiButtonExpressiveProps } from '@guebbit/vue-ui';

const bag: UiButtonExpressiveProps = { effect: 'doors', openOn: 'hover' };

const chosen = 'rollup' as UiButtonExpressiveProps['effect'];

const size = 'sm' as 'sm' | 'lg';
</script>

<template>
    <UiButtonExpressive v-bind="bag" />
    <UiButtonExpressive :effect="chosen" :size="size" animate="hover" />
    <UiButtonExpressive size="xs" push-down />

    <!-- @vue-expect-error `xs` is too small with an effect -->
    <UiButtonExpressive effect="rollup" size="xs" />

    <!-- @vue-expect-error no push with an effect -->
    <UiButtonExpressive effect="rollup" push-down />

    <!-- @vue-expect-error no such effect -->
    <UiButtonExpressive effect="rollup-up" />

    <!-- @vue-expect-error css-ui draws no tonal one -->
    <UiButtonExpressive variant="tonal" />
</template>
