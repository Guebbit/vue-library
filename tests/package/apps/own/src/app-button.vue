<script setup lang="ts">
import { UiButton, type UiButtonProps } from '@guebbit/vue-ui';

// The look of this app. `pressed` and `current` stay unset when
// nobody gives them.
const props = withDefaults(defineProps<UiButtonProps>(), {
    variant: 'tonal',
    animate: 'hover',
    pressed: undefined,
    current: undefined
});

defineSlots<InstanceType<typeof UiButton>['$slots']>();
</script>

<template>
    <UiButton v-bind="props">
        <template v-if="$slots.icon" #icon>
            <slot name="icon" />
        </template>
        <slot />
    </UiButton>
</template>
