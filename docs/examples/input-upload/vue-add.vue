<script setup lang="ts">
import { ref } from 'vue';
import { UiInputUpload } from '@guebbit/vue-ui';

const files = ref<File[]>([]);

/** Adds the new files to the old ones. An empty choice, as after a reset, empties the list. */
const add = (chosen: readonly File[]): void => {
    files.value = chosen.length > 0 ? [...files.value, ...chosen] : [];
};
</script>

<template>
    <UiInputUpload
        :model-value="files"
        label="Documents"
        multiple
        variant="outlined"
        animate="hover"
        @update:model-value="add"
    />
    <div>
        Documents held:
        <output aria-label="Documents held">{{
            files.map(({ name }) => name).join(', ') || 'none'
        }}</output>
    </div>
</template>
