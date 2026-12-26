<script setup lang="ts">
/** Every component on one page, with filters. The first page is in the served html. */
import { computed, nextTick, onMounted, ref, useTemplateRef, watch } from 'vue';
import type { Catalog } from '../../../../scripts/docs/catalog/types';
import ComponentCard from './component-card.vue';
import { siteCatalog } from './data';
import {
    type CatalogFilters,
    findItems,
    LEVEL_NAMES,
    noFilters,
    pageOf,
    readAddress,
    writeAddress
} from './search';

const { catalog = siteCatalog } = defineProps<{
    /** Unset: the site's own. */
    catalog?: Catalog;
}>();

const filters = ref<CatalogFilters>(noFilters());

// Not called `list`: up to Vue 3.5.0 a ref and its constant of one name warn.
const listElement = useTemplateRef<HTMLElement>('list');

const found = computed(() => findItems(catalog, filters.value));

const current = computed(() => pageOf(found.value, filters.value.page));

const isFiltered = computed(
    () =>
        filters.value.query.trim() !== '' ||
        filters.value.category !== '' ||
        filters.value.tags.length > 0
);

/** How many a button would leave, with the other filters as they are. */
const countWith = (change: Partial<CatalogFilters>): number =>
    findItems(catalog, { ...filters.value, ...change }).length;

const categories = computed(() =>
    [{ id: '', label: 'All' }, ...catalog.categories].map((word) => ({
        ...word,
        isPressed: filters.value.category === word.id,
        count: countWith({ category: word.id })
    }))
);

const tags = computed(() =>
    catalog.tags.map((word) => ({
        ...word,
        isPressed: filters.value.tags.includes(word.id),
        count: countWith({ tags: [...new Set([...filters.value.tags, word.id])] })
    }))
);

const status = computed(() => {
    const total = catalog.items.length;
    if (total === 0) return 'No components yet';
    if (found.value.length === 0) return 'No component matches';
    const noun = total === 1 ? 'component' : 'components';
    const amount = isFiltered.value
        ? `${found.value.length} of ${total} ${noun}`
        : `${total} ${noun}`;
    const { page, pages } = current.value;
    return pages > 1 ? `${amount}, page ${page} of ${pages}` : amount;
});

/** Another filter starts at the first page. */
const change = (changed: Partial<CatalogFilters>): void => {
    filters.value = { ...filters.value, page: 1, ...changed };
};

const toggleTag = (id: string): void => {
    const { tags: chosen } = filters.value;
    change({ tags: chosen.includes(id) ? chosen.filter((tag) => tag !== id) : [...chosen, id] });
};

/** A new page starts at its top, for the eye and for the keyboard. */
const goTo = async (page: number): Promise<void> => {
    change({ page });
    await nextTick();
    listElement.value?.focus({ preventScroll: true });
    listElement.value?.scrollIntoView({ block: 'start' });
};

// The address keeps the filters, so that "back" and a shared link find them again.
onMounted(() => {
    filters.value = readAddress(location.search, catalog);
    watch(filters, (present) =>
        history.replaceState(
            history.state,
            '',
            `${location.pathname}${writeAddress(present)}${location.hash}`
        )
    );
});
</script>

<template>
    <div class="catalog vp-raw">
        <form
            v-if="catalog.items.length > 0"
            class="catalog-filters"
            role="search"
            aria-label="Components"
            @submit.prevent
        >
            <input
                :value="filters.query"
                class="catalog-search"
                type="search"
                autocomplete="off"
                spellcheck="false"
                aria-label="Search the components"
                placeholder="Search: loader, price, badge…"
                @input="change({ query: ($event.target as HTMLInputElement).value })"
            />
            <div class="catalog-group" role="group" aria-label="Category">
                <button
                    v-for="word in categories"
                    :key="word.id"
                    type="button"
                    :aria-pressed="word.isPressed"
                    :disabled="word.count === 0 && !word.isPressed"
                    @click="change({ category: word.id })"
                >
                    {{ word.label }} <span class="catalog-count">{{ word.count }}</span>
                </button>
            </div>
            <div class="catalog-group catalog-tags" role="group" aria-label="Tags">
                <button
                    v-for="word in tags"
                    :key="word.id"
                    type="button"
                    :aria-pressed="word.isPressed"
                    :disabled="word.count === 0 && !word.isPressed"
                    @click="toggleTag(word.id)"
                >
                    {{ word.label }} <span class="catalog-count">{{ word.count }}</span>
                </button>
            </div>
        </form>

        <div class="catalog-status">
            <p role="status">{{ status }}</p>
            <button v-if="isFiltered" type="button" @click="filters = noFilters()">
                Clear filters
            </button>
        </div>

        <ul
            v-if="found.length > 0"
            ref="list"
            class="overview"
            tabindex="-1"
            :aria-label="`Components, page ${current.page} of ${current.pages}`"
        >
            <ComponentCard v-for="item in current.shown" :key="item.folder" :item="item">
                <span class="catalog-level">
                    {{ LEVEL_NAMES[item.level] }} · {{ item.components.join(', ') }}
                </span>
            </ComponentCard>
        </ul>

        <nav v-if="current.pages > 1" class="catalog-pages" aria-label="Pages of components">
            <button type="button" :disabled="current.page === 1" @click="goTo(current.page - 1)">
                Previous
            </button>
            <button
                v-for="number in current.pages"
                :key="number"
                type="button"
                :aria-label="`Page ${number}`"
                :aria-current="number === current.page ? 'page' : undefined"
                @click="goTo(number)"
            >
                {{ number }}
            </button>
            <button
                type="button"
                :disabled="current.page === current.pages"
                @click="goTo(current.page + 1)"
            >
                Next
            </button>
        </nav>
    </div>
</template>

<style>
/* From css-ui's own catalogue. */
.catalog {
    margin-top: 24px;
}

/* The catalogue's own buttons, never those in the previews. */
.catalog :is(.catalog-filters, .catalog-status, .catalog-pages) button {
    min-height: 32px;
    padding: 4px 12px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 16px;
    background: transparent;
    color: var(--vp-c-text-1);
    font: inherit;
    font-size: 14px;
    line-height: 1.5;
    cursor: pointer;

    &:hover {
        border-color: var(--vp-c-text-2);
    }

    &:is([aria-pressed='true'], [aria-current]) {
        border-color: var(--vp-c-text-1);
        background: var(--vp-c-text-1);
        color: var(--vp-c-bg);
    }

    &:disabled {
        border-color: var(--vp-c-divider);
        opacity: 0.45;
        cursor: default;
    }
}

.catalog :is(.catalog-filters, .catalog-status, .catalog-pages) :is(button, input):focus-visible,
.catalog .overview:focus-visible {
    outline: 2px solid var(--vp-c-text-1);
    outline-offset: 2px;
}

/* The header of the site stays above the list after a jump to it. */
.catalog .overview {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 17em), 1fr));
    scroll-margin-top: calc(var(--vp-nav-height, 64px) + 80px);
}

.catalog .overview > li {
    display: flex;
    flex-direction: column;
}

.catalog .overview > li > p {
    flex: 1;
    padding-bottom: 8px;
}

.catalog-filters {
    display: grid;
    gap: 12px;
}

.catalog-search {
    width: 100%;
    min-height: 44px;
    padding: 8px 16px;
    border: 1px solid var(--vp-c-text-3);
    border-radius: 8px;
    background: var(--vp-c-bg);
    color: var(--vp-c-text-1);
    font: inherit;
    font-size: 16px;
}

.catalog-search::placeholder {
    color: var(--vp-c-text-2);
    opacity: 1;
}

.catalog-group {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.catalog .catalog-filters .catalog-tags button {
    border-style: dashed;
}

.catalog-count {
    margin-left: 2px;
    font-size: 12px;
    font-variant-numeric: tabular-nums;
}

.catalog-status {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    align-items: center;
    min-height: 32px;
    margin-top: 24px;
}

.catalog-status p {
    margin: 0;
    color: var(--vp-c-text-2);
    font-size: 14px;
}

.catalog .catalog-status + .overview {
    margin-top: 12px;
}

.catalog-level {
    padding: 0 16px 14px;
    color: var(--vp-c-text-2);
    font-size: 12px;
}

.catalog-pages {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
    margin-top: 32px;
}

.catalog .catalog-pages button {
    min-width: 40px;
    min-height: 40px;
    border-radius: 8px;
}
</style>
