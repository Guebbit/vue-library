<script setup lang="ts">
/**
 * The control of one prop: native fields, drawn by the site. Not our own components, though this is
 * their site: a theme, or a rule for `.button` that a guide teaches, would change the panel too, and
 * a fault of the button would hide the tool that shows it.
 */
import { computed, ref, useId } from 'vue';
import type { ApiProp, ApiValue } from '../../../../scripts/docs/api/types';
import ControlClash from './control-clash.vue';
import ControlHelp from './control-help.vue';
import PropName from './prop-name.vue';
import {
    choicesOf,
    type ControlKind,
    type ControlSettings,
    meaningOfUnset,
    restingWord,
    unsetLabel,
    type Word
} from './rule';
import WordChoice from './word-choice.vue';

const { prop, control, settings, value } = defineProps<{
    prop: ApiProp;
    control: Exclude<ControlKind, 'sliders' | 'reason'>;
    /** Of its component. */
    settings: ControlSettings;
    /** What the component has now; `undefined` is unset. */
    value: unknown;
    /** What the types refuse beside the present value: `effect`, `size="xs"`. */
    clashes: string[];
}>();

const emit = defineEmits<{
    /** The new value; `undefined` unsets the prop. */
    change: [value: unknown];
}>();

const fieldId = useId();

const description = `${fieldId}-help ${fieldId}-clash`;

/** The native field of each kind that takes a text. */
const FIELD_TYPES: Partial<Record<ControlKind, string>> = {
    text: 'text',
    number: 'number',
    date: 'datetime-local'
};

const fieldType = computed(() => FIELD_TYPES[control]);

/** A list to choose one from: "unset" where nothing else says it, the words, and what is not in it. */
const words = computed<Word[]>(() => {
    const label = unsetLabel(prop, settings);
    const choices = choicesOf(prop, settings);
    const resting = restingWord(prop, settings)?.[0];
    const isOther = value !== undefined && choices.every(([, choice]) => choice !== value);
    return [
        ...(label === undefined ? [] : [{ name: label, value: undefined, isUnset: true }]),
        ...choices.map(([name, choice]) => ({ name, value: choice, isResting: name === resting })),
        ...(isOther ? [{ name: 'as it is', value }] : [])
    ];
});

/** The place of the word that is in force, chosen or not. */
const chosen = computed(() =>
    words.value.findIndex((word) =>
        value === undefined
            ? word.isUnset === true || word.isResting === true
            : !word.isUnset && word.value === value
    )
);

const isOn = computed(() => (value === undefined ? prop.default === 'true' : value === true));

const picked = computed<unknown[]>(() => {
    if (value === undefined) return [];
    return Array.isArray(value) ? (value as unknown[]) : [value];
});

/** A date with an hour and no zone: `2030-08-14T19:00`. */
const CLOCK_TIME = /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::[\d.]+)?$/;

/** What a text, number or date field shows. */
const written = computed(() => {
    if (control !== 'date')
        return typeof value === 'string' || typeof value === 'number' ? String(value) : '';
    // A clock time without a zone is shown as it is: `Date` would read it in the zone of this computer.
    if (typeof value === 'string' && CLOCK_TIME.test(value)) return value.slice(0, 16);
    const date = new Date(value as string);
    return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 16);
});

/**
 * What an empty field says: what happens without the prop, `unset: UTC`. Emptied by the reader, one
 * the component needs has its first value again.
 */
const emptyText = computed(() => {
    if (value !== undefined) return written.value;
    const meaning = meaningOfUnset(prop);
    return meaning === undefined ? 'unset' : `unset: ${meaning}`;
});

/**
 * What stands in the field while the reader types there, number or not yet: `12.0` on the way to
 * `12.05`. Nobody else writes in it before they are done.
 */
const typed = ref<string>();

const select = (event: Event): void =>
    emit('change', words.value[(event.target as HTMLSelectElement).selectedIndex].value);

/** One word alone, several as a list, none as unset. */
const pick = (word: ApiValue, isPicked: boolean): void => {
    const all = (prop.values ?? []).filter((candidate) =>
        candidate === word ? isPicked : picked.value.includes(candidate)
    );
    emit('change', all.length > 1 ? all : all[0]);
};

const write = (event: Event): void => {
    const field = event.target as HTMLInputElement;
    typed.value = field.value;
    // Half a number or half a date, `-`: it says nothing yet.
    if (field.validity.badInput) return;
    if (field.value === '') emit('change', undefined);
    else if (control === 'number') emit('change', field.valueAsNumber);
    // A date too as it is written, without a zone: the component shows the same hour.
    else emit('change', field.value);
};

/** Typed to the end: the field shows what the component has, also where it was emptied in vain. */
const settle = (event: Event): void => {
    typed.value = undefined;
    (event.target as HTMLInputElement).value = written.value;
};
</script>

<template>
    <div
        v-if="control === 'switch'"
        class="demo-control demo-boolean"
        :class="{ 'demo-is-set': value !== undefined }"
    >
        <label :for="fieldId">
            <input
                :id="fieldId"
                type="checkbox"
                role="switch"
                :aria-describedby="description"
                :checked="isOn"
                @change="emit('change', ($event.target as HTMLInputElement).checked)"
            />
            <span class="demo-control-name"><PropName :name="prop.name" /></span>
        </label>
        <ControlHelp :id="`${fieldId}-help`" :prop="prop" />
        <ControlClash :id="`${fieldId}-clash`" :clashes="clashes" />
    </div>
    <div
        v-else-if="fieldType || control === 'select'"
        class="demo-control demo-row"
        :class="{ 'demo-is-set': value !== undefined }"
    >
        <div class="demo-control-head">
            <label :for="fieldId" class="demo-control-name"><PropName :name="prop.name" /></label>
            <ControlHelp :id="`${fieldId}-help`" :prop="prop" />
        </div>
        <select
            v-if="control === 'select'"
            :id="fieldId"
            class="demo-field"
            :aria-describedby="description"
            :value="chosen"
            @change="select"
        >
            <option v-for="({ name }, index) in words" :key="name" :value="index">
                {{ name }}
            </option>
        </select>
        <input
            v-else
            :id="fieldId"
            class="demo-field"
            :type="fieldType"
            step="any"
            :placeholder="emptyText"
            :aria-describedby="description"
            :value="typed ?? written"
            @input="write"
            @change="settle"
            @blur="settle"
        />
        <ControlClash :id="`${fieldId}-clash`" :clashes="clashes" />
    </div>
    <div
        v-else
        class="demo-control demo-row"
        :class="{ 'demo-is-set': value !== undefined }"
        :role="control === 'checkboxes' ? 'group' : 'radiogroup'"
        :aria-labelledby="fieldId"
        :aria-describedby="description"
    >
        <div class="demo-control-head">
            <span :id="fieldId" class="demo-control-name"><PropName :name="prop.name" /></span>
            <ControlHelp :id="`${fieldId}-help`" :prop="prop" />
        </div>
        <div v-if="control === 'checkboxes'" class="demo-words">
            <label
                v-for="(word, index) in prop.values"
                :key="String(word)"
                :for="`${fieldId}-${index}`"
                class="demo-word"
            >
                <input
                    :id="`${fieldId}-${index}`"
                    type="checkbox"
                    :checked="picked.includes(word)"
                    @change="pick(word, ($event.target as HTMLInputElement).checked)"
                />
                {{ word }}
            </label>
        </div>
        <WordChoice
            v-else
            :words="words"
            :chosen="chosen"
            :has-rounds="control === 'swatches'"
            @choose="emit('change', $event)"
        />
        <ControlClash :id="`${fieldId}-clash`" :clashes="clashes" />
    </div>
</template>
