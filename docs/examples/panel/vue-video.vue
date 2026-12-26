<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue';
import { UiButton, UiPanel } from '@guebbit/vue-ui';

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
    <UiPanel overlay :vars="{ padding: '24px' }" style="min-height: 240px">
        <template #media>
            <video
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
        <div>
            <p>Muted, so that it may start by itself.</p>
            <UiButton variant="tonal" color="surface" animate="hover" @click="toggle">
                {{ isPlaying ? 'Pause video' : 'Play video' }}
            </UiButton>
        </div>
    </UiPanel>
</template>
