<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiField, UiInputUpload, UiInputUploadZone } from '@guebbit/vue-ui';

const letter = ref<File | null>(null);

const samples = ref<File[]>([]);

const sent = ref('nothing yet');

/** Shows what a server would get. */
const send = ({ currentTarget }: Event): void => {
    const data = new FormData(currentTarget as HTMLFormElement);
    sent.value = [...data]
        .map(
            ([key, value]) => `${key}=${typeof value === 'string' ? value : value.name || 'empty'}`
        )
        .join(', ');
};
</script>

<template>
    <form style="display: grid; gap: 16px; width: 24em; max-width: 100%" @submit.prevent="send">
        <UiField label="Letter" required>
            <UiInputUpload v-model="letter" name="letter" variant="outlined" animate="hover" />
        </UiField>
        <UiInputUploadZone
            v-model="samples"
            name="sample"
            label="Samples of your work"
            multiple
            variant="outlined"
            animate="hover"
        />
        <div style="display: flex; gap: 12px">
            <UiButton type="reset" variant="tonal" animate="hover">Start again</UiButton>
            <UiButton type="submit" animate="hover">Apply</UiButton>
        </div>
        <div>
            Held:
            <output aria-label="Held">{{
                [letter?.name ?? 'null', ...samples.map(({ name }) => name)].join(', ')
            }}</output>
        </div>
        <div>
            Sent: <output aria-label="Sent">{{ sent }}</output>
        </div>
    </form>
</template>
