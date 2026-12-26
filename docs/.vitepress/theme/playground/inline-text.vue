<script setup lang="ts">
/** A sentence from a comment or a `controls` file, its `code` and its links drawn as such. */
import { withBase } from 'vitepress';
import { computed } from 'vue';

const { text } = defineProps<{ text: string }>();

/** `[Button](/components/button#link)`, or `code`. */
const MARK = /\[(?<words>[^\]]+)\]\((?<page>\/[^)#]*)(?<anchor>#[^)]*)?\)|`(?<code>[^`]*)`/g;

/** The address of a page of this site, as VitePress writes it: `/components/button.html#link`. */
const addressOf = (page: string, anchor = ''): string => withBase(`${page}.html${anchor}`);

/** Pieces of plain text, of code and of links, in their order. */
const parts = computed(() => {
    const found: { text: string; isCode?: boolean; address?: string }[] = [];
    let end = 0;
    for (const { index, 0: whole, groups } of text.matchAll(MARK)) {
        const { words, page, anchor, code } = groups as Record<string, string | undefined>;
        found.push(
            { text: text.slice(end, index) },
            page === undefined
                ? { text: code ?? '', isCode: true }
                : { text: words ?? '', address: addressOf(page, anchor) }
        );
        end = index + whole.length;
    }
    return [...found, { text: text.slice(end) }];
});
</script>

<template>
    <template v-for="(part, index) in parts" :key="index">
        <code v-if="part.isCode">{{ part.text }}</code>
        <a v-else-if="part.address" :href="part.address">{{ part.text }}</a>
        <template v-else>{{ part.text }}</template>
    </template>
</template>
