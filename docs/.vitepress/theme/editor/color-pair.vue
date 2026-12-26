<script setup lang="ts">
/** One colour, to pick and to write, and for a role the text on it: black or white. */
import { computed, ref, useId } from 'vue';
import WordChoice from '../playground/word-choice.vue';
import { bestText, readColor } from './model';

const { color, text } = defineProps<{
    /** What stands before it: "Colour". */
    label: string;
    /** The same for who sees no heading: "Primary, colour". */
    name: string;
    /** Six hex digits. */
    color: string;
    /** The chosen text. Unset: the better one, by itself. */
    text?: string;
    /** The text on it is chosen here. */
    hasText?: boolean;
}>();

const emit = defineEmits<{
    /** Another colour. */
    color: [value: string];
    /** Another text; `undefined` is the better one, by itself. */
    text: [value: string | undefined];
}>();

const hintId = useId();

/** What the reader is writing; `undefined` when the field shows the colour as it is. */
const draft = ref<string>();

const isWrong = computed(() => draft.value !== undefined && !readColor(draft.value));

const write = (event: Event): void => {
    draft.value = (event.target as HTMLInputElement).value;
    const written = readColor(draft.value);
    if (written) emit('color', written);
};

const pick = (event: Event): void =>
    emit('color', (event.target as HTMLInputElement).value.slice(1));

const TEXTS = [
    { name: 'black', value: '000000' },
    { name: 'white', value: 'ffffff' }
];

const best = computed(() => bestText(color));

const words = computed(() =>
    TEXTS.map((word) => ({ ...word, isResting: word.value === best.value }))
);
</script>

<template>
    <div class="theme-pair">
        <span>{{ label }}</span>
        <input type="color" :aria-label="`${name}: pick`" :value="`#${color}`" @input="pick" />
        <input
            type="text"
            class="demo-field"
            autocomplete="off"
            spellcheck="false"
            :aria-label="`${name}: write`"
            :aria-invalid="isWrong"
            :aria-describedby="isWrong ? hintId : undefined"
            :value="draft ?? `#${color}`"
            @input="write"
            @blur="draft = undefined"
        />
        <WordChoice
            v-if="hasText"
            role="radiogroup"
            :aria-label="`${name}: the text on it`"
            :class="{ 'demo-is-set': text !== undefined && text !== best }"
            :words="words"
            :chosen="TEXTS.findIndex(({ value }) => value === (text ?? best))"
            :has-rounds="false"
            @choose="emit('text', $event === best ? undefined : String($event))"
        />
        <p v-if="isWrong" :id="hintId" class="theme-hint">
            Write it as <code>#0af</code>, <code>#00aaff</code> or <code>0 170 255</code>.
        </p>
    </div>
</template>
