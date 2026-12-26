<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue';
import { UiButton, UiPanelStrips } from '@guebbit/vue-ui';

const strips = [
    {
        title: 'The pier',
        text: 'Where the boats leave.',
        image: { src: '/art/panel-strips-dawn.svg', alt: '' }
    },
    { title: 'On the water', text: 'Filmed from the north shore.', active: true },
    {
        title: 'The boathouse',
        text: 'Dinner is at eight.',
        image: { src: '/art/panel-strips-dusk.svg', alt: '' }
    }
];

const video = useTemplateRef<HTMLVideoElement>('video');

const isPlaying = ref(false);

onMounted(() => {
    // Who asked for less motion starts with a still film.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) video.value?.pause();
    isPlaying.value = video.value?.paused === false;
});

/** Stops the film, or goes on. A browser may refuse to play: then the button says so by itself. */
const toggle = async () => {
    if (isPlaying.value) video.value?.pause();
    else await video.value?.play().catch(() => undefined);
};
</script>

<template>
    <UiPanelStrips label="The lake" :items="strips" animate="hover">
        <template #media="{ index }">
            <video
                v-if="index === 1"
                ref="video"
                autoplay
                muted
                loop
                playsinline
                aria-hidden="true"
                @play="isPlaying = true"
                @pause="isPlaying = false"
            >
                <source
                    src="https://assets.guebbit.com/guebbit/video/normal.mp4"
                    type="video/mp4"
                />
            </video>
        </template>
    </UiPanelStrips>
    <UiButton variant="tonal" animate="hover" @click="toggle">
        {{ isPlaying ? 'Pause video' : 'Play video' }}
    </UiButton>
</template>
