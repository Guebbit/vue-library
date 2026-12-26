<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue';
import { UiInputUploadList, UiInputUploadZone, type UploadItem } from '@guebbit/vue-ui';

/** A row of ours holds more than the list asks for: how often it was tried. */
type Row = UploadItem & { tries: number };

const rows = ref<Row[]>([
    { id: 'plan', name: 'floor-plan.pdf', size: 840_000, status: 'done', tries: 1 },
    {
        id: 'film',
        name: 'walk-through-of-the-house.mov',
        status: 'error',
        message: 'The line was cut.',
        tries: 1
    }
]);

let count = 0;

/** Plays the app that sends: each step is what a real upload would tell. */
const step = (): void => {
    for (const row of rows.value) {
        if (row.status === 'waiting') {
            row.status = 'uploading';
            row.progress = 0;
        } else if (row.status === 'uploading') {
            row.progress = Math.min(100, (row.progress ?? 0) + 20);
            if (row.progress === 100) row.status = 'done';
        }
    }
    if (rows.value.every(({ status }) => status === 'done' || status === 'error')) stop();
};

let timer: ReturnType<typeof setInterval> | undefined;

const stop = (): void => {
    clearInterval(timer);
    timer = undefined;
};

const start = (): void => {
    timer ??= setInterval(step, 600);
};

onBeforeUnmount(stop);

const add = (files: readonly File[]): void => {
    for (const file of files) {
        count += 1;
        rows.value.push({ id: count, file, status: 'waiting', tries: 1 });
    }
    start();
};

const retry = (row: Row): void => {
    row.status = 'waiting';
    row.tries += 1;
    start();
};

const remove = (row: Row): void => {
    rows.value = rows.value.filter(({ id }) => id !== row.id);
};

/** One line for a screen reader: the rows themselves say nothing when they change. */
const news = computed(() => {
    const done = rows.value.filter(({ status }) => status === 'done').length;
    return `${done} of ${rows.value.length} sent`;
});
</script>

<template>
    <div style="display: grid; gap: 16px; width: 26em; max-width: 100%">
        <UiInputUploadZone
            :model-value="[]"
            label="Add files"
            multiple
            variant="outlined"
            animate="hover"
            @update:model-value="add"
        />
        <UiInputUploadList :items="rows" @retry="retry" @remove="remove" />
        <p role="status" style="margin: 0">{{ news }}</p>
    </div>
</template>
