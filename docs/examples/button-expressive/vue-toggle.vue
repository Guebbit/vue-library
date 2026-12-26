<script setup lang="ts">
import { ref } from 'vue';
import { UiButtonExpressive } from '@guebbit/vue-ui';

const isFollowing = ref(false);

const isOpen = ref(false);
</script>

<template>
    <!-- #region follow -->
    <UiButtonExpressive
        variant="outlined"
        effect="popup-fill"
        animate="active"
        :pressed="isFollowing"
        @click="isFollowing = !isFollowing"
    >
        Follow
    </UiButtonExpressive>
    <div>
        Follow: <output aria-label="Follow">{{ isFollowing }}</output>
    </div>
    <!-- #endregion follow -->
    <!-- #region doors -->
    <UiButtonExpressive
        variant="outlined"
        effect="doors"
        open-on="active"
        :pressed="isOpen"
        @click="isOpen = !isOpen"
    >
        Lights
    </UiButtonExpressive>
    <div>
        Lights: <output aria-label="Lights">{{ isOpen }}</output>
    </div>
    <!-- #endregion doors -->
</template>
