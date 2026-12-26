<script setup lang="ts">
import { UiPanelStrips } from '@guebbit/vue-ui';

const rooms = [
    {
        title: 'Lake room',
        text: 'Two windows to the east. The boats wake you.',
        image: { src: '/art/panel-strips-dawn.svg', alt: '' }
    },
    {
        title: 'Garden room',
        text: 'A door to the grass, and the shade of one old tree.',
        image: { src: '/art/panel-strips-noon.svg', alt: '' }
    },
    {
        title: 'Attic',
        text: 'Low beams, and the last sun of the day.',
        image: { src: '/art/panel-strips-golden.svg', alt: '' }
    }
];

const opened = rooms.map((room, index) => ({ ...room, active: index === 1 }));

const choices = rooms.map((room, value) => ({ ...room, value }));
</script>

<template>
    <!-- #region plain -->
    <UiPanelStrips label="Rooms" :items="rooms" animate="hover" />
    <!-- #endregion plain -->
    <!-- #region active: one open, no motion -->
    <UiPanelStrips :items="opened" />
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiPanelStrips
        mode="choice"
        label="Room, sold out"
        :items="choices"
        :model-value="2"
        animate="hover"
        disabled
    />
    <!-- #endregion disabled -->
</template>
