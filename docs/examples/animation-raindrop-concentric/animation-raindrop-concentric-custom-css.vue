<script setup lang="ts">
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui';
</script>

<template>
    <div style="position: relative; overflow: hidden; width: 100%; height: 200px">
        <UiAnimationRaindropConcentric
            animate="always"
            :vars="{
                'main-color': '233 30 99',
                size: '40px',
                'border-size': '2px',
                duration: '3s'
            }"
            style="top: 50%; left: 50%"
        />
    </div>
</template>
