<script setup lang="ts">
import { ref } from 'vue';
import { UiButtonIconFocus } from '@guebbit/vue-ui';

const isMuted = ref(false);
</script>

<template>
    <UiButtonIconFocus animate="active" :pressed="isMuted" @click="isMuted = !isMuted">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M4 9v6h4l5 5V4L8 9zm11 0 6 6m0-6-6 6"
                    stroke="currentColor"
                    stroke-width="2"
                />
            </svg>
        </template>
        Mute
    </UiButtonIconFocus>
    <div>
        Mute: <output aria-label="Mute">{{ isMuted }}</output>
    </div>
</template>
