<script setup lang="ts">
import { ref } from 'vue';
import { UiInputUploadList, type UploadItem } from '@guebbit/vue-ui';

const files = ref<UploadItem[]>([
    { id: 1, name: 'signed-lease.pdf', size: 1_300_000, status: 'done', disabled: true },
    { id: 2, name: 'floor-plan.png', size: 340, status: 'done' }
]);

const remove = (item: UploadItem): void => {
    files.value = files.value.filter(({ id }) => id !== item.id);
};
</script>

<template>
    <UiInputUploadList
        :items="files"
        label="Files of the lease"
        style="width: 26em; max-width: 100%"
        @remove="remove"
    />
</template>
