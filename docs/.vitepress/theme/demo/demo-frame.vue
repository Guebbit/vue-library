<script setup lang="ts">
/**
 * The bordered box around live components, the same for a demo and a playground: the bar, a place
 * for controls, the stage and the code.
 */
import { useData, withBase } from 'vitepress';
import { computed, onBeforeUnmount, onMounted, ref, useId, useTemplateRef } from 'vue';
import { holdLink } from './hold-link';
import './stage.css';

const { holdsStage, story, hasRole } = defineProps<{
    /** What the box shows, for a screen reader. */
    label: string;
    /** Puts the examples' own role on the stage. */
    hasRole?: boolean;
    /** Its id in Storybook. */
    story?: string;
    /** Keeps the stage in view while the controls under it scroll. */
    holdsStage?: boolean;
}>();

/** Whether the code is shown. */
const isCodeOpen = defineModel<boolean>('codeOpen', { default: false });

/** The narrowest stage, in pixels: a small phone. */
const NARROWEST = 320;

const widthId = useId();

const stage = useTemplateRef<HTMLElement>('stage');

/** The stage's room. A guess until it is measured: the server draws the slider too. */
const available = ref(1000);

/** The chosen width; `null` is all there is. */
const chosen = ref<number | null>(null);

const width = computed(() => chosen.value ?? available.value);

const resize = (event: Event): void => {
    const { valueAsNumber } = event.target as HTMLInputElement;
    chosen.value = valueAsNumber < available.value ? valueAsNumber : null;
};

const isRightToLeft = ref(false);

const { isDark } = useData();

/** The server knows no reader, and Vue keeps the address it wrote: theirs is written once awake. */
const isAwake = ref(false);

/** The same example in Storybook, dressed as here. */
const storybook = computed(() => {
    const dress = [
        `theme:${isAwake.value && isDark.value ? 'dark' : 'light'}`,
        `role:${hasRole ? 'brand' : 'none'}`,
        ...(isRightToLeft.value ? ['direction:rtl'] : [])
    ];
    return withBase(`/storybook/?path=/story/${story}&globals=${dress.join(';')}`);
});

/** The most of the window a held stage may take, so that there is room left for the controls. */
const HELD_SHARE = { wide: 0.55, phone: 0.3 };

/** From here on VitePress shows its menu beside the page. */
const WIDE = '(min-width: 960px)';

/** The height of the held stage, in pixels; `undefined` when it scrolls away with the page. */
const held = ref<number>();

/** Measures the room, and lets go of a width that no longer fits. */
const measure = (): void => {
    const room = stage.value?.parentElement?.clientWidth ?? 0;
    available.value = Math.max(NARROWEST, room);
    if (chosen.value !== null && chosen.value >= available.value) chosen.value = null;
    const share = matchMedia(WIDE).matches ? HELD_SHARE.wide : HELD_SHARE.phone;
    // Without its border, which only a held stage has: at the limit it would come and go for ever.
    const isLow = (stage.value?.clientHeight ?? 0) <= window.innerHeight * share;
    held.value = holdsStage && isLow ? stage.value?.offsetHeight : undefined;
};

let observer: ResizeObserver | undefined;

onMounted(() => {
    isAwake.value = true;
    observer = new ResizeObserver(measure);
    observer.observe(stage.value!.parentElement!);
    observer.observe(stage.value!);
    stage.value!.addEventListener('click', holdLink);
    measure();
});

onBeforeUnmount(() => observer?.disconnect());

defineExpose({ stage });
</script>

<template>
    <div
        class="demo"
        role="group"
        :aria-label="label"
        :style="held === undefined ? undefined : { '--held': `${held}px` }"
    >
        <div class="demo-bar">
            <slot name="bar" />
            <label class="demo-width" :for="widthId">
                Width
                <input
                    :id="widthId"
                    type="range"
                    :min="NARROWEST"
                    :max="available"
                    :value="width"
                    :aria-valuetext="chosen === null ? 'full' : `${chosen} pixels`"
                    @input="resize"
                />
                <output aria-hidden="true">{{ chosen === null ? 'full' : `${chosen}px` }}</output>
            </label>
            <button
                type="button"
                :aria-pressed="isRightToLeft"
                @click="isRightToLeft = !isRightToLeft"
            >
                Right to left
            </button>
            <a v-if="story" class="demo-storybook" :href="storybook" target="_blank" rel="noopener"
                >Playground ↗&#xFE0E;</a
            >
            <button
                type="button"
                class="demo-toggle"
                :aria-expanded="isCodeOpen"
                @click="isCodeOpen = !isCodeOpen"
            >
                Code
            </button>
        </div>
        <div
            ref="stage"
            class="demo-stage"
            :class="{
                'use-brand': hasRole,
                'demo-stage-held': held !== undefined,
                'demo-stage-last': !isCodeOpen && !$slots.panel
            }"
            :dir="isRightToLeft ? 'rtl' : undefined"
            :style="chosen === null ? undefined : { maxWidth: `${chosen}px` }"
        >
            <slot />
        </div>
        <slot name="panel" />
        <div v-show="isCodeOpen" class="demo-code"><slot name="code" /></div>
    </div>
</template>

<style>
/*
 * From css-ui's own demo box. Box, stage, tile and `.demo-live` never clip: a component that sticks
 * while the page scrolls (PanelStack) would stick to the box instead.
 */
.demo {
    margin: 24px 0 48px;
    border: 1px solid var(--vp-c-divider);
    border-radius: 12px;
}

.demo-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    padding: 8px 12px;
    border-bottom: 1px solid var(--vp-c-divider);
}

.demo-bar :is(button, a) {
    display: inline-flex;
    gap: 6px;
    align-items: center;
    min-height: 28px;
    padding: 2px 10px;
    border: 1px solid transparent;
    border-radius: 14px;
    background: transparent;
    color: var(--vp-c-text-2);
    font: 500 13px/1.5 var(--vp-font-family-base);
    cursor: pointer;
    text-decoration: none;
}

.demo-bar :is(button, a):hover {
    color: var(--vp-c-text-1);
}

.demo-bar button:is([aria-pressed='true'], [aria-expanded='true']) {
    background: var(--vp-c-default-soft);
    color: var(--vp-c-text-1);
}

.demo-width {
    display: inline-flex;
    gap: 8px;
    align-items: center;
    padding-inline: 10px;
    color: var(--vp-c-text-2);
    font: 500 13px/1.5 var(--vp-font-family-base);
}

.demo-width input {
    width: 120px;
    height: 24px;
    margin: 0;
    accent-color: var(--vp-c-text-1);
}

.demo-width output {
    min-width: 3.5em;
    font-variant-numeric: tabular-nums;
}

.demo-bar .demo-toggle {
    margin-inline-start: auto;
}

.demo
    :is(.demo-bar, .demo-panel, .demo-tile > figcaption)
    :is(a, button, input, select, summary):focus-visible {
    outline: 2px solid var(--vp-c-text-1);
    outline-offset: 2px;
}

.demo .demo-tile > figcaption button:focus-visible {
    outline-color: var(--worn-ink, var(--vp-c-text-1));
}

/* The `--worn-…` are there only while a theme is worn: `stage.css`. */
.demo-stage {
    margin-inline: auto;
    background: var(--worn-ground);
    color-scheme: var(--worn-scheme);
}

/* Nothing clips the stage: it follows the corners of the box itself. */
.demo-stage-last {
    border-radius: 0 0 11px 11px;
}

/*
 * Under VitePress's own bars: on a phone the one that names the section, from 960px on the menu. And
 * under the line about the reader's theme.
 */
:root {
    --demo-top: calc(var(--vp-layout-top-height, 0px) + 48px);
}

@media (min-width: 960px) {
    :root {
        --demo-top: calc(var(--vp-layout-top-height, 0px) + var(--vp-nav-height) + 48px);
    }

    :root:has(.VPLocalNav.empty) {
        --demo-top: calc(var(--vp-layout-top-height, 0px) + var(--vp-nav-height));
    }
}

@media (min-width: 1280px) {
    :root {
        --demo-top: calc(var(--vp-layout-top-height, 0px) + var(--vp-nav-height));
    }
}

.demo-stage-held {
    position: sticky;
    z-index: 1;
    top: var(--demo-top);
    border-bottom: 1px solid var(--vp-c-divider);
    background: var(--worn-ground, var(--vp-c-bg));
}

/* A control that gets the focus from below stops under the held stage, not behind it. */
.demo-panel :is(input, select, button, summary) {
    scroll-margin-top: calc(var(--demo-top) + var(--held, 0px) + 32px);
}

.demo-code {
    padding: 0 12px 4px;
    border-top: 1px solid var(--vp-c-divider);
}

/* VitePress lets code stick out of a phone's page; in a box it would leave the box. */
.vp-doc .demo-code :is(div[class*='language-'], .vp-code-group .tabs) {
    margin-inline: 0;
    border-radius: 8px;
}

.vp-doc .demo-code .vp-code-group .tabs {
    border-radius: 8px 8px 0 0;
}

/* Close together, so that the longest bar stands on one line from a window of 1280px on. */
@media (min-width: 640px) {
    .demo-bar {
        gap: 0;
        padding-inline: 8px;
    }

    .demo-bar :is(button, a, .demo-width) {
        padding-inline: 6px;
    }

    .demo-width {
        gap: 4px;
    }

    .demo-width input {
        width: 60px;
    }

    .demo-width output {
        min-width: 3.2em;
    }
}

/* The page is narrower than most widths then. */
@media (max-width: 639px) {
    .demo-width {
        display: none;
    }
}
</style>
