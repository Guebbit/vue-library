<script setup lang="ts">
import { UiPanel } from '@guebbit/vue-ui';
</script>

<template>
    <UiPanel overlay text-shadow :vars="{ padding: '24px' }" style="min-height: 500px">
        <template #media>
            <img src="https://placedog.net/1000/1000" alt="" title="" />
        </template>
        <div style="font-size: 2em; font-weight: 600; line-height: 1.5">
            A shadow lifts this text off the picture
        </div>
    </UiPanel>
</template>
