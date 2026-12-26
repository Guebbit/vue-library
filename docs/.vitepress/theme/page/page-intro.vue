<script setup lang="ts">
/** What stands under the title of a component's page: what it is, in two words and one sentence. */
import { onMounted, onUnmounted, ref } from 'vue';
import type { Level } from '../../../../scripts/docs/api/types';
import { LEVEL_NAMES } from '../catalog/search';

defineProps<{
    level: Level;
    /** The name of its category in the catalogue. A private component has none. */
    category?: string;
}>();

/** Whether the system asks for less motion. Only the browser knows: never in the served page. */
const isStill = ref(false);

let query: MediaQueryList | undefined;

const read = (): void => {
    isStill.value = query?.matches ?? false;
};

onMounted(() => {
    query = matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener('change', read);
    read();
});

onUnmounted(() => query?.removeEventListener('change', read));
</script>

<template>
    <div class="page-intro">
        <div class="page-badges">
            <span class="VPBadge tip">{{ LEVEL_NAMES[level] }}</span>
            <span v-if="category" class="VPBadge info">{{ category }}</span>
        </div>
        <slot />
        <p v-if="isStill" class="page-still">
            Your system asks for less motion, so the demos on this page stand still. This is
            intended.
        </p>
    </div>
</template>

<style>
.page-badges {
    display: flex;
    gap: 8px;
    margin-top: 12px;
}

.page-badges .VPBadge {
    margin: 0;
    transform: none;
}

.vp-doc .page-still {
    color: var(--vp-c-text-2);
    font-size: 14px;
}
</style>
