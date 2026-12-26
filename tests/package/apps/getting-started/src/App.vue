<script setup lang="ts">
import { ref } from 'vue';
import { UiButton } from '@guebbit/vue-ui';

const count = ref(0);
</script>

<template>
    <UiButton color="primary" animate="hover" @click="count++">
        Clicked {{ count }} times
    </UiButton>
</template>
