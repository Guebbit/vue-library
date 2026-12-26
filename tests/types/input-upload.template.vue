<script setup lang="ts">
/**
 * `v-model` on the file controls, with the right and the wrong `ref`. Compiled by
 * `npm run type-check`, never run.
 */
import { ref, shallowRef } from 'vue';
import {
    UiInputUpload,
    UiInputUploadAvatar,
    UiInputUploadList,
    UiInputUploadZone,
    type UploadItem
} from '@guebbit/vue-ui';

const one = ref<File | null>(null);

const several = ref<File[]>([]);

const shallow = shallowRef<File[]>([]);

const text = ref('');

const reason = ref('');

const tries = ref(0);

const rows = ref<(UploadItem & { tries: number })[]>([]);
</script>

<template>
    <UiInputUpload v-model="one" label="x" accept=".pdf" capture="environment" />
    <UiInputUpload v-model="several" multiple @refuse="(files) => (reason = files[0].reason)" />
    <UiInputUpload v-model="shallow" multiple webkitdirectory />
    <UiInputUploadZone v-model="one" />
    <UiInputUploadZone v-model="several" multiple>
        <template #default="{ over }">{{ over ? 'Let go' : 'Drop them' }}</template>
    </UiInputUploadZone>
    <UiInputUploadAvatar v-model="one" src="/me.jpg" />
    <UiInputUploadList :items="rows" @remove="(row) => (tries = row.tries)">
        <template #meta="{ item }">{{ item.tries.toFixed() }}</template>
    </UiInputUploadList>

    <!-- @vue-expect-error with `multiple` the value is a list -->
    <UiInputUpload v-model="one" multiple />
    <!-- @vue-expect-error a list needs `multiple` -->
    <UiInputUpload v-model="several" />
    <!-- @vue-expect-error with `multiple` the value is a list -->
    <UiInputUploadZone v-model="one" multiple />
    <!-- @vue-expect-error a list needs `multiple` -->
    <UiInputUploadZone v-model="several" />
    <!-- @vue-expect-error an avatar holds one picture -->
    <UiInputUploadAvatar v-model="several" />
    <!-- @vue-expect-error a file is no text -->
    <UiInputUpload v-model="text" />
    <!-- @vue-expect-error bytes are a number -->
    <UiInputUpload max-size="10" />
</template>
