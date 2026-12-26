<script setup lang="ts">
import { ref } from 'vue';
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui';

const running = ref(true);
</script>

<template>
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            pattern="drift"
            animate="active"
            :active="running"
            style="top: 50%; left: 50%"
            :vars="{ size: '40px', duration: '4s' }"
        />
    </div>
    <button type="button" @click="running = !running">{{ running ? 'Pause' : 'Play' }}</button>
    <div>
        Running: <output aria-label="Running">{{ running }}</output>
    </div>
</template>
