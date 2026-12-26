<script setup lang="ts">
import { ref } from 'vue';
import { UiButtonParallelogram } from '@guebbit/vue-ui';

const isOn = ref(false);
</script>

<template>
    <UiButtonParallelogram animate="active" ends="active" :pressed="isOn" @click="isOn = !isOn">
        Turbo
    </UiButtonParallelogram>
    <div>
        Turbo: <output aria-label="Turbo">{{ isOn }}</output>
    </div>
</template>
