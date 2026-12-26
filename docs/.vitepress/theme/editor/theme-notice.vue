<script setup lang="ts">
/**
 * The line over every page of a site that wears another theme than ours. The server draws all of its
 * words, and the mark on `<html>`, which the script in the head sets, shows the right ones: nothing
 * moves when the page wakes up.
 */
import { withBase } from 'vitepress';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import {
    followLink,
    followStore,
    giveUpOwn,
    goBack,
    keepLink,
    leaveLink,
    wake,
    wearOver
} from './state';

/** What a press did, for a screen reader: the line itself is gone then. */
const said = ref('');

const keep = (): void => {
    said.value = keepLink()
        ? 'The theme is kept in this browser.'
        : 'This browser keeps nothing: the theme stays until the page is loaded again.';
};

const back = (): void => {
    goBack();
    said.value = 'Your own theme is back.';
};

const leave = (): void => {
    leaveLink();
    said.value = 'The theme is taken off.';
};

const remove = (): void => {
    wearOver(undefined);
    said.value = 'The theme is taken off.';
};

const giveUp = (): void => {
    giveUpOwn();
    said.value = 'Your own theme is forgotten.';
};

/** What brings news from outside: a link in this page, another tab, and a page the browser had put aside. */
const NEWS = { hashchange: followLink, storage: followStore, pageshow: followStore };

onMounted(() => {
    wake();
    for (const [name, follow] of Object.entries(NEWS)) addEventListener(name, follow);
});

onBeforeUnmount(() => {
    for (const [name, follow] of Object.entries(NEWS)) removeEventListener(name, follow);
});
</script>

<template>
    <aside class="theme-notice" aria-label="Theme">
        <p class="theme-notice-mine">
            <span>This site wears your theme.</span>
            <a :href="withBase('/guide/theme-editor.html')">Change it</a>
            <button type="button" @click="remove">Take it off</button>
        </p>
        <p class="theme-notice-linked">
            <span>This theme came with a link.</span>
            <button type="button" @click="keep">Keep it</button>
            <button type="button" class="theme-notice-back" @click="back">Back to mine</button>
            <button type="button" class="theme-notice-off" @click="leave">Take it off</button>
        </p>
        <p class="theme-notice-over">
            <span>Your own theme is put away.</span>
            <button type="button" @click="back">Back to mine</button>
            <button type="button" @click="giveUp">Forget it</button>
        </p>
        <p class="theme-notice-changed">
            <span>This change took the place of your theme.</span>
            <button type="button" @click="back">Back to mine</button>
        </p>
    </aside>
    <p class="visually-hidden" aria-live="polite">{{ said }}</p>
</template>

<style>
/* VitePress moves its bars down by this variable. */
:root {
    --theme-notice: 40px;
}

/* Its words take two lines there. */
@media (max-width: 389px) {
    :root {
        --theme-notice: 58px;
    }
}

/* The page of the editor needs no line that leads to it, and has "Back to mine" among its own buttons. */
:root[data-theme-worn]:not(:has(.theme-editor-page)),
:root[data-theme-worn^='linked'] {
    --vp-layout-top-height: var(--theme-notice);

    .theme-notice {
        display: flex;
    }
}

.theme-notice {
    position: fixed;
    z-index: var(--vp-z-index-layout-top);
    inset: 0 0 auto;
    box-sizing: border-box;
    display: none;
    align-items: center;
    justify-content: center;
    height: var(--theme-notice);
    padding: 0 12px;
    border-bottom: 1px solid var(--vp-c-divider);
    background: var(--vp-c-bg-alt);
    color: var(--vp-c-text-1);
    font: 13px/1.5 var(--vp-font-family-base);
}

.theme-notice p {
    display: flex;
    flex-wrap: wrap;
    gap: 0 10px;
    align-items: center;
    justify-content: center;
    margin: 0;
}

:root:not([data-theme-worn='mine']) .theme-notice-mine,
:root:not([data-theme-worn^='linked']) .theme-notice-linked,
:root:not([data-theme-worn='over-mine']) .theme-notice-over,
:root:not([data-theme-worn='changed']) .theme-notice-changed,
:root:not([data-theme-worn='linked-over-mine']) .theme-notice-back,
:root:not([data-theme-worn='linked']) .theme-notice-off {
    display: none;
}

.theme-notice :is(a, button) {
    min-height: 24px;
    padding: 0 2px;
    border: 0;
    background: none;
    color: inherit;
    font: 500 13px/24px var(--vp-font-family-base);
    text-decoration: underline;
    text-underline-offset: 3px;
    cursor: pointer;
}

.theme-notice :is(a, button):focus-visible {
    border-radius: 4px;
    outline: 2px solid var(--vp-c-text-1);
    outline-offset: 0;
}
</style>
