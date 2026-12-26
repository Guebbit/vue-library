<script setup lang="ts">
import { UiCard, UiCardImageHover, type UiCardImageHoverProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardImageHoverProps }>();
</script>

<template>
    <UiCardImageHover v-bind="values">
        <UiCard title="Round trees">
            <p>Two of them turn orange a week before the others.</p>
        </UiCard>
    </UiCardImageHover>
</template>
