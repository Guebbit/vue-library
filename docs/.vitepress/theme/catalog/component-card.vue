<script setup lang="ts">
/** One component in a list: its picture, which is the live component, and the link to its page. */
import { withBase } from 'vitepress';
import type { CatalogItem } from '../../../../scripts/docs/catalog/types';
import { sitePreviews } from './data';

defineProps<{ item: CatalogItem }>();
</script>

<template>
    <li>
        <div class="overview-preview use-brand" inert>
            <component :is="sitePreviews[item.folder]" v-if="sitePreviews[item.folder]" />
        </div>
        <a :href="withBase(`/components/${item.folder}.html`)">{{ item.title }}</a>
        <p>{{ item.description }}</p>
        <slot />
    </li>
</template>

<style>
/* From css-ui's own overview. */
.overview {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 15em), 1fr));
    gap: 24px;
    margin: 24px 0 0;
    padding: 0;
    list-style: none;
}

.overview > li {
    position: relative;
    min-width: 0;
    margin: 0;
    border: 1px solid var(--vp-c-divider);
    border-radius: 8px;
    overflow: hidden;
}

.overview > li:is(:hover, :focus-within) {
    border-color: var(--vp-c-text-2);
}

.overview > li > a {
    display: block;
    padding: 12px 16px 0;
    color: var(--vp-c-text-1);
    font-weight: 600;
}

/* The whole box is the link. */
.overview > li > a::after {
    content: '';
    position: absolute;
    inset: 0;
}

.overview > li > a:focus-visible {
    outline: none;
}

.overview > li > a:focus-visible::after {
    border-radius: 8px;
    outline: 2px solid var(--vp-c-text-1);
    outline-offset: -2px;
}

.overview > li > p {
    margin: 0;
    padding: 4px 16px 16px;
    color: var(--vp-c-text-2);
    font-size: 14px;
    line-height: 1.5;
}

.overview-preview {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    justify-content: center;
    height: 200px;
    padding: 16px;
    border-bottom: 1px solid var(--vp-c-divider);
    /* The ground of a worn theme: `demo/stage.css`. */
    background: var(--worn-ground);
    color: rgb(var(--on-surface));
    color-scheme: var(--worn-scheme);
    overflow: hidden;
}

.overview-preview > * {
    max-width: 100%;
}

/*
 * Twenty loops at once are too many: each one runs while its box is pointed at. Not the ones named
 * here: their first frame is empty.
 */
.overview-preview
    :not(
        [class*='progress-circular-'],
        [class*='progress-circular-'] *,
        .button-neon,
        .button-neon *,
        .progression-icon-showcase,
        .progression-icon-showcase *
    ) {
    &,
    &::before,
    &::after {
        animation-play-state: paused !important;
    }
}

.overview > li:is(:hover, :focus-within) > .overview-preview * {
    &,
    &::before,
    &::after {
        animation-play-state: running !important;
    }
}
</style>
