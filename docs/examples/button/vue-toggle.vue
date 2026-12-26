<script setup lang="ts">
import { ref } from 'vue';
import { UiButton } from '@guebbit/vue-ui';

const isPressed = ref(false);
</script>

<template>
    <!-- #region tonal -->
    <UiButton variant="tonal" animate="hover" :pressed="isPressed" @click="isPressed = !isPressed">
        Bold
    </UiButton>
    <div>
        Bold: <output aria-label="Bold">{{ isPressed }}</output>
    </div>
    <!-- #endregion tonal -->
    <!-- #region motion -->
    <UiButton animate="active" :pressed="isPressed" @click="isPressed = !isPressed">
        Follow
    </UiButton>
    <div>
        Follow: <output aria-label="Follow">{{ isPressed }}</output>
    </div>
    <!-- #endregion motion -->
</template>
