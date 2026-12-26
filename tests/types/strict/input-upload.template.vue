<script setup lang="ts">
/**
 * What `v-model` sends back on a file control, which Vue compares with the `ref` only by
 * `strictTemplates`. Compiled by `npm run type-check`, never run.
 */
import { ref } from 'vue';
import { UiInputUpload, UiInputUploadAvatar, UiInputUploadZone } from '@guebbit/vue-ui';

const one = ref<File | null>(null);

const never = ref<File>(new File([], 'a.txt'));

const several = ref<File[]>([]);
</script>

<template>
    <UiInputUpload v-model="one" webkitdirectory />
    <UiInputUploadZone v-model="several" multiple />
    <UiInputUploadAvatar v-model="one" />

    <!-- @vue-expect-error an emptied control sends `null` -->
    <UiInputUpload v-model="never" />
    <!-- @vue-expect-error html has no read-only files -->
    <UiInputUpload readonly />
    <!-- @vue-expect-error an avatar holds one picture -->
    <UiInputUploadAvatar multiple />
</template>
