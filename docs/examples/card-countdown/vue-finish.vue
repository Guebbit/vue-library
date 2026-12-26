<script setup lang="ts">
import { UiButton, UiCardCountdown } from '@guebbit/vue-ui';
import { ref } from 'vue';

const until = ref<number | null>(null);

const message = ref('');

const start = () => {
    message.value = '';
    until.value = Date.now() + 10_000;
};
</script>

<template>
    <UiButton @click="start">Start</UiButton>
    <UiCardCountdown
        label="Sale ends in"
        :until="until"
        :units="['minutes', 'seconds']"
        @finish="message = 'The sale is over.'"
    />
    <p role="status">{{ message }}</p>
</template>
