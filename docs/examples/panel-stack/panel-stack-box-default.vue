<script setup lang="ts">
import { UiPanelStack, UiPanelStackSlab } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region boxed -->
    <UiPanelStack as="ul" :boxed="{ label: 'What we do' }">
        <UiPanelStackSlab
            overline="Service"
            title="Shops that sell while you sleep"
            text="Catalogue, payments and stock in one place, ready in six weeks."
            :image="{ src: '/art/panel-stack-build.svg', alt: '' }"
        >
            <template #actions>
                <a href="#boxed">How a shop is built</a>
            </template>
        </UiPanelStackSlab>
        <UiPanelStackSlab
            overline="Service"
            title="A name people remember"
            text="Logo, colours and a voice. One small book holds all of it."
        >
            <template #actions>
                <a href="#boxed">See three brands</a>
            </template>
        </UiPanelStackSlab>
        <UiPanelStackSlab
            number="24/7"
            title="Care after the launch"
            text="Someone answers at night too. Updates and backups are on us."
            :image="{ src: '/art/panel-stack-listen.svg', alt: '' }"
        >
            <template #actions>
                <a href="#boxed">Read the care plan</a>
            </template>
        </UiPanelStackSlab>
    </UiPanelStack>
    <!-- #endregion boxed -->
    <!-- #region own-colours -->
    <UiPanelStack
        as="ul"
        :boxed="{ label: 'Case studies', height: '26em' }"
        :vars="{ step: '22px', shrink: 0.06 }"
    >
        <UiPanelStackSlab
            overline="Case study · bakery"
            title="Bread ordered by nine, baked by six"
            :image="{ src: '/art/panel-stack-launch.svg', alt: '' }"
            :vars="{ 'main-color': '45 27 78', 'on-main-color': '255 243 196' }"
        />
        <UiPanelStackSlab
            overline="Case study · bike repair"
            title="A queue you can see from home"
            :image="{ src: '/art/panel-stack-build.svg', alt: '' }"
            :vars="{ 'main-color': '255 209 102', 'on-main-color': '18 52 59' }"
        />
        <UiPanelStackSlab
            overline="Case study · school"
            title="One timetable for forty teachers"
            :image="{ src: '/art/panel-stack-sketch.svg', alt: '' }"
            :vars="{ 'main-color': '251 241 226', 'on-main-color': '43 45 66' }"
        />
    </UiPanelStack>
    <!-- #endregion own-colours -->
</template>
