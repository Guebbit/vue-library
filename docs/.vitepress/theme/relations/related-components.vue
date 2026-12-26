<script setup lang="ts">
/** What a component is built on, or what is built on it: the Markdown step says which. */
import { computed } from 'vue';
import type { Catalog } from '../../../../scripts/docs/catalog/types';
import ComponentCard from '../catalog/component-card.vue';
import { siteCatalog } from '../catalog/data';

const {
    kind,
    folders,
    catalog = siteCatalog
} = defineProps<{
    kind: 'bases' | 'users';
    /** css-ui folders, in the order shown. */
    folders: string[];
    /** Unset: the site's own. */
    catalog?: Catalog;
}>();

const title = computed(() =>
    kind === 'bases'
        ? { id: 'built-on', text: 'Built on' }
        : { id: 'built-on-this-one', text: 'Built on this one' }
);

const items = computed(() => catalog.items.filter(({ folder }) => folders.includes(folder)));
</script>

<template>
    <nav
        v-if="items.length > 0"
        class="relations vp-raw"
        :class="`relations-${kind}`"
        :aria-labelledby="title.id"
    >
        <!-- A heading with an id: the page's own menu lists it with the others. -->
        <h2 :id="title.id" class="relations-title">{{ title.text }}</h2>
        <ul class="overview">
            <ComponentCard v-for="item in items" :key="item.folder" :item="item" />
        </ul>
    </nav>
</template>

<style>
/* From css-ui's own relations. */
.relations-title {
    margin: 0 0 16px;
    color: var(--vp-c-text-1);
    font-size: 24px;
    font-weight: 600;
    line-height: 32px;
    letter-spacing: -0.02em;
    scroll-margin-top: calc(var(--vp-nav-height, 64px) + 80px);
}

/* On top: a line of small cards, the picture beside the words. */
.relations-bases {
    margin-block: 24px 40px;
    padding-bottom: 32px;
    border-bottom: 1px solid var(--vp-c-divider);
}

.relations-bases .overview {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 15em), 1fr));
    gap: 12px;
    margin: 0;
}

.relations-bases .overview > li {
    display: grid;
    grid-template-rows: auto 1fr;
    grid-template-columns: 88px minmax(0, 1fr);
    column-gap: 12px;
    align-items: start;
}

.relations-bases .overview-preview {
    grid-row: 1 / 3;
    height: 88px;
    min-height: 0;
    padding: 8px;
    border: 0;
}

/* The picture of the catalogue, whole and small. */
.relations-bases .overview-preview > * {
    zoom: 0.36;
}

.relations-bases .overview > li > a {
    padding: 10px 12px 0 0;
}

.relations-bases .overview > li > p {
    padding: 0 12px 10px 0;
    font-size: 13px;
    line-height: 1.45;
}

.relations-users {
    margin-block: 64px 40px;
    padding-top: 24px;
    border-top: 1px solid var(--vp-c-divider);
}

.relations-users .overview {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 14em), 1fr));
    margin-top: 16px;
}
</style>
