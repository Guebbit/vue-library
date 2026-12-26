<script setup lang="ts">
import { ref } from 'vue';
import { UiInputUpload } from '@guebbit/vue-ui';

const contract = ref<File | null>(null);

const photos = ref<File[]>([]);
</script>

<template>
    <!-- #region one -->
    <UiInputUpload
        v-model="contract"
        label="Contract"
        name="contract"
        variant="outlined"
        animate="hover"
    />
    <div>
        Contract held: <output aria-label="Contract held">{{ contract?.name ?? 'null' }}</output>
    </div>
    <!-- #endregion one -->
    <!-- #region many -->
    <UiInputUpload
        v-model="photos"
        label="Photos"
        name="photo"
        multiple
        variant="outlined"
        animate="hover"
    />
    <div>
        Photos held:
        <output aria-label="Photos held">{{
            photos.map(({ name }) => name).join(', ') || 'none'
        }}</output>
    </div>
    <!-- #endregion many -->
</template>
