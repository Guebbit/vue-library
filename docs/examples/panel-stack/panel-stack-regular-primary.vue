<script setup lang="ts">
import { UiPanelStack, UiPanelStackSlab } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region process -->
    <UiPanelStack numbered color="brand">
        <UiPanelStackSlab
            overline="Week 1"
            title="We listen before we draw"
            text="Two days in your shop, one with your customers. We leave with a list of what hurts, in their words."
            :image="{ src: '/art/panel-stack-listen.svg', alt: '' }"
        />
        <UiPanelStackSlab
            overline="Weeks 2 and 3"
            title="Three sketches, one choice"
            text="You see three directions on paper, each with its price. You pick one, and we throw the others away."
            :image="{ src: '/art/panel-stack-sketch.svg', alt: '' }"
        />
        <UiPanelStackSlab
            overline="Weeks 4 to 9"
            title="Built in the open"
            text="A working version every Friday, on your own phone. What you do not like on Friday is gone on Monday."
            :image="{ src: '/art/panel-stack-build.svg', alt: '' }"
        />
        <UiPanelStackSlab
            overline="Week 10"
            title="Launch, then a year of care"
            text="We go live on a quiet Tuesday and stay on call. Fixes are free for twelve months."
            :image="{ src: '/art/panel-stack-launch.svg', alt: '' }"
        >
            <template #actions>
                <a href="#process">See a finished project</a>
            </template>
        </UiPanelStackSlab>
    </UiPanelStack>
    <!-- #endregion process -->
</template>
