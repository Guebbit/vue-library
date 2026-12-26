<script setup lang="ts">
/** A live example with its code: what the Markdown step writes for `<Demo …/>`. */
import { withBase } from 'vitepress';
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import CodeFile from '../code/code-file.vue';
import DemoFrame from './demo-frame.vue';
import { canEngage, engage } from './engage';
import { isWithRole } from './role';

const {
    example,
    labels,
    code,
    min = '15em',
    hasColor,
    noRole,
    plays
} = defineProps<{
    /** `button/button-tonal-default`. */
    example: string;
    /** The name of each tile's region, or `''`. */
    labels: string[];
    /** Where its code is. */
    code: string;
    /** Its id in Storybook. */
    story?: string;
    /** The narrowest tile. */
    min?: string;
    /** One tile under the other. */
    wide?: boolean;
    /** The code has a `color`: the role of the bar would change nothing. */
    hasColor?: boolean;
    /** The component takes no role: the switch would change nothing. */
    noRole?: boolean;
    /** Its source tells that something moves under the pointer, or once: a reader can play it. */
    plays?: boolean;
    /** The code has the examples' own role, which a reader's app does not know. */
    usesBrand?: boolean;
}>();

const codeFile = useTemplateRef<{ $el: Element; load: () => Promise<void> }>('codeFile');

const isCodeOpen = ref(false);

/** Opens the code at the tab of one tile. */
const showCode = async (index: number): Promise<void> => {
    isCodeOpen.value = true;
    await codeFile.value?.load();
    await nextTick();
    codeFile.value?.$el.querySelectorAll<HTMLInputElement>('.tabs input')[index]?.click();
};

const hasSwitch = computed(() => !hasColor && !noRole);

/** How long the tiles look as they do under the pointer, in milliseconds. */
const PLAY_TIME = 2000;

const tiles = useTemplateRef<HTMLElement>('tiles');

/** A new round mounts the tiles again: motion that runs once starts over. */
const round = ref(0);

/** Why nothing moves, after a press of "Play". */
const isStill = ref(false);

/** Whether something drawn waits for the pointer: the source does not always tell. */
const hasWaiting = ref(false);

const isPlayable = computed(() => plays || hasWaiting.value);

onMounted(() => {
    hasWaiting.value = canEngage(tiles.value!);
});

/** Ends the present play. */
let rest: (() => void) | undefined;

const play = async (): Promise<void> => {
    rest?.();
    isStill.value = matchMedia('(prefers-reduced-motion: reduce)').matches;
    round.value += 1;
    await nextTick();
    // One picture at rest first, or there is nothing to move from.
    await new Promise(requestAnimationFrame);
    const release = tiles.value ? engage(tiles.value) : undefined;
    const timer = setTimeout(() => rest?.(), PLAY_TIME);
    rest = () => {
        clearTimeout(timer);
        release?.();
        rest = undefined;
    };
};

onBeforeUnmount(() => rest?.());
</script>

<template>
    <DemoFrame
        v-model:code-open="isCodeOpen"
        :story="story"
        :label="`Example ${example}`"
        :has-role="hasSwitch && isWithRole"
    >
        <template v-if="hasSwitch || isPlayable" #bar>
            <button v-if="isPlayable" type="button" @click="play">
                <i class="demo-play" />Play
            </button>
            <div v-if="hasSwitch" class="demo-switch" role="group" aria-label="Colour">
                <button type="button" :aria-pressed="isWithRole" @click="isWithRole = true">
                    <i class="demo-dot demo-dot-role" />Brand
                </button>
                <button type="button" :aria-pressed="!isWithRole" @click="isWithRole = false">
                    <i class="demo-dot" />No role
                </button>
            </div>
        </template>
        <template #default>
            <p v-if="isPlayable" class="demo-still" role="status">
                <template v-if="isStill">
                    Your system asks for less motion, so nothing moves here. This is intended.
                </template>
            </p>
            <div
                ref="tiles"
                class="demo-tiles"
                :class="{ 'demo-tiles-wide': wide }"
                :style="{ '--demo-min': min }"
            >
                <figure v-for="(label, index) in labels" :key="index" class="demo-tile">
                    <div :key="round" class="demo-live vp-raw">
                        <slot :name="`tile-${index}`" />
                    </div>
                    <figcaption v-if="label">
                        <button
                            type="button"
                            :aria-label="`Code of ${label}`"
                            @click="showCode(index)"
                        >
                            {{ label }}
                        </button>
                    </figcaption>
                </figure>
            </div>
        </template>
        <template #code>
            <p v-if="usesBrand" class="demo-brand">
                <code>brand</code> is a role of these examples:
                <a :href="withBase('/guide/add-your-own-colour.html')">add your own colour</a>.
            </p>
            <CodeFile ref="codeFile" :address="code" :is-open="isCodeOpen" />
        </template>
    </DemoFrame>
</template>

<style>
.demo-switch {
    display: flex;
}

.demo-dot {
    width: 10px;
    height: 10px;
    border: 1px solid currentcolor;
    border-radius: 50%;
}

.demo-dot-role {
    border-color: transparent;
    /* A reader's theme may have no second colour. */
    background: linear-gradient(
        135deg,
        rgb(var(--brand)) 50%,
        rgb(var(--active-brand, var(--brand))) 50%
    );
}

.demo-play {
    border-block: 5px solid transparent;
    border-inline-start: 8px solid currentcolor;
}

.vp-doc .demo-still {
    margin: 0;
    padding: 0 24px;
    color: var(--worn-ink);
    font-size: 14px;
}

.vp-doc .demo-still:not(:empty) {
    padding-top: 12px;
}

.demo-tile > figcaption button {
    min-height: 24px;
    padding: 0 8px;
    border: 0;
    border-radius: 6px;
    background: transparent;
    color: var(--worn-ink, var(--vp-c-text-2));
    font: 12px/1.5 var(--vp-font-family-mono);
    cursor: pointer;
}

.demo-tile > figcaption button:hover {
    color: var(--worn-ink, var(--vp-c-text-1));
    text-decoration: underline;
}

.vp-doc .demo-brand {
    margin: 12px 0 0;
    font-size: 14px;
}
</style>
