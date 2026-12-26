<script setup lang="ts">
import { ref } from 'vue';
import { UiButtonNeon } from '@guebbit/vue-ui';

const isOn = ref(false);
</script>

<template>
    <UiButtonNeon calm animate="active" :pressed="isOn" @click="isOn = !isOn">Sign</UiButtonNeon>
    <div>
        Sign: <output aria-label="Sign">{{ isOn }}</output>
    </div>
</template>
