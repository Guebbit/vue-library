<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiInputUploadAvatar } from '@guebbit/vue-ui';

const picture = ref<File | null>(null);
</script>

<template>
    <!-- #region chosen: choose a picture -->
    <UiInputUploadAvatar
        v-model="picture"
        src="/art/input-upload-portrait.svg"
        initials="ID"
        label="Change your picture"
        variant="outlined"
        animate="hover"
    />
    <UiButton size="sm" variant="tonal" animate="hover" :disabled="!picture" @click="picture = null"
        >Back to the old one</UiButton
    >
    <div>
        Picture held: <output aria-label="Picture held">{{ picture?.name ?? 'null' }}</output>
    </div>
    <!-- #endregion chosen -->
</template>
