<script setup lang="ts">
/**
 * The "?" of a control: its press shows what the prop or the variable does. A native popover: Escape
 * and a press beside it close it, and nothing on the page moves.
 * https://developer.mozilla.org/docs/Web/API/Popover_API
 */
import { computed, onBeforeUnmount, useTemplateRef } from 'vue';
import type { ApiProp } from '../../../../scripts/docs/api/types';
import { explainEngaged } from '../markdown/fences';
import InlineText from './inline-text.vue';

const { prop } = defineProps<{
    /** Its control is described by it, open or not. */
    id: string;
    /** The prop, or the variable. */
    prop: Pick<ApiProp, 'name' | 'description'>;
}>();

/** Each one is read alone, so each says what "engaged" means. */
const words = computed(() => explainEngaged(prop.description));

const mark = useTemplateRef<HTMLElement>('mark');

const text = useTemplateRef<HTMLElement>('text');

/** Room to the edges of the window, in pixels. */
const EDGE = 12;

/** Ends the watch over the page, while it is open. */
let stopWatching: (() => void) | undefined;

/** Puts it under its "?", inside the window. The page moves away from it, so scrolling closes it. */
const settle = ({ newState }: ToggleEvent): void => {
    stopWatching?.();
    if (newState !== 'open') return;
    const { left, bottom } = mark.value!.getBoundingClientRect();
    const box = text.value!;
    box.style.left = `${Math.max(EDGE, Math.min(left, window.innerWidth - box.offsetWidth - EDGE))}px`;
    box.style.top = `${Math.min(bottom + 4, window.innerHeight - box.offsetHeight - EDGE)}px`;
    const start = window.scrollY;
    const watch = new AbortController();
    stopWatching = () => watch.abort();
    window.addEventListener(
        'scroll',
        () => {
            // Safari tells late that the page moved to a "?" that got the focus: it stands still by now.
            if (window.scrollY !== start) box.hidePopover();
        },
        { passive: true, signal: watch.signal }
    );
};

onBeforeUnmount(() => stopWatching?.());
</script>

<template>
    <button
        ref="mark"
        type="button"
        class="demo-help"
        :aria-label="`What ${prop.name} does`"
        :popovertarget="id"
    >
        ?
    </button>
    <span :id="id" ref="text" popover class="demo-help-text" @toggle="settle">
        <InlineText :text="words" />
    </span>
</template>

<style>
.demo-help {
    width: 24px;
    height: 24px;
    padding: 0;
    border: 1px solid var(--vp-c-divider);
    border-radius: 50%;
    background: transparent;
    color: var(--vp-c-text-2);
    font: 500 12px/1 var(--vp-font-family-base);
    cursor: pointer;
}

.demo-help:hover {
    border-color: currentcolor;
    color: var(--vp-c-text-1);
}

.demo-help-text {
    position: fixed;
    inset: auto;
    box-sizing: border-box;
    width: max-content;
    max-width: min(340px, calc(100vw - 24px));
    margin: 0;
    padding: 10px 14px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 8px;
    background: var(--vp-c-bg-elv);
    box-shadow: var(--vp-shadow-3);
    color: var(--vp-c-text-1);
    font: 13px/1.6 var(--vp-font-family-base);
    white-space: normal;
}
</style>
