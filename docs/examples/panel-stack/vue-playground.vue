<script setup lang="ts">
import { UiPanelStack, type UiPanelStackProps, UiPanelStackSlab } from '@guebbit/vue-ui';

defineProps<{ values: UiPanelStackProps }>();
</script>

<template>
    <UiPanelStack v-bind="values">
        <UiPanelStackSlab
            overline="Week 1"
            title="We listen before we draw"
            text="Two days in your shop."
            :image="{ src: '/art/panel-stack-listen.svg', alt: '' }"
        />
        <UiPanelStackSlab
            overline="Weeks 2 and 3"
            title="Three sketches, one choice"
            text="You pick one of three directions."
            :image="{ src: '/art/panel-stack-sketch.svg', alt: '' }"
        />
        <UiPanelStackSlab
            overline="Weeks 4 to 9"
            title="Built in the open"
            text="A working version every Friday."
            :image="{ src: '/art/panel-stack-build.svg', alt: '' }"
        />
    </UiPanelStack>
</template>
