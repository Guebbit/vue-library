<script setup lang="ts">
/** The code of a file of its own, loaded when it is opened. Until then, and without script: a link. */
import { withBase } from 'vitepress';
import { ref, watch } from 'vue';

const { address, isOpen } = defineProps<{
    /** `/code/button/button-tonal-default.html`. */
    address: string;
    /** The place it stands in is open. */
    isOpen: boolean;
}>();

const html = ref('');

/** The one request, while it runs and after it. */
let request: Promise<void> | undefined;

const read = async (): Promise<void> => {
    const answer = await fetch(withBase(address));
    if (!answer.ok) throw new Error(`${address}: ${answer.status}`);
    // The rest is for a reader who opens the file by itself.
    html.value = /<main>(.*)<\/main>/s.exec(await answer.text())![1];
};

/** Loads it, once. Without an answer the link stays, and the next try asks again. */
const load = (): Promise<void> => {
    request ??= read().catch((error: unknown) => {
        // eslint-disable-next-line no-console -- the reader sees only the link: here is why
        console.error(error);
        request = undefined;
    });
    return request;
};

watch(
    () => isOpen,
    (isNow) => {
        if (isNow) return load();
        return undefined;
    }
);

defineExpose({ load });
</script>

<template>
    <!-- eslint-disable-next-line vue/no-v-html -- our own file, written by the build -->
    <div v-if="html" v-html="html" />
    <p v-else class="code-link">
        <!-- With a target VitePress leaves the link alone: this is no page of its own. -->
        <a :href="withBase(address)" target="_blank">The code in a page of its own</a>
    </p>
</template>
