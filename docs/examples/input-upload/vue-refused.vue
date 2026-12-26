<script setup lang="ts">
import { ref } from 'vue';
import { type RefusedFile, UiField, UiInputUploadZone } from '@guebbit/vue-ui';

const LIMIT = 5_000_000;

const scan = ref<File | null>(null);

const error = ref('');

const reasons = {
    type: 'is not a PDF',
    size: 'is over 5 MB',
    count: 'is one of several: choose one'
};

/** Says it in the line under the zone. A good choice empties the line again. */
const tell = (refused: readonly RefusedFile[]): void => {
    error.value = refused.map(({ file, reason }) => `${file.name} ${reasons[reason]}.`).join(' ');
};
</script>

<template>
    <UiField label="Passport scan" :error="error" style="width: 24em; max-width: 100%">
        <UiInputUploadZone
            v-model="scan"
            accept=".pdf"
            :max-size="LIMIT"
            hint="One PDF, up to 5 MB"
            variant="outlined"
            animate="hover"
            @update:model-value="error = ''"
            @refuse="tell"
        />
    </UiField>
    <div>
        Scan held: <output aria-label="Scan held">{{ scan?.name ?? 'null' }}</output>
    </div>
</template>
