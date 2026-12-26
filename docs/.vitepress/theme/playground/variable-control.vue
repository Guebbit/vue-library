<script setup lang="ts">
/** The control of one css variable: a slider, or a colour field. It starts where the component is. */
import { toTriplet } from '@guebbit/vue-ui';
import { computed, useId, useTemplateRef } from 'vue';
import type { ApiVariable } from '../../../../scripts/docs/api/types';
import ControlHelp from './control-help.vue';
import { readRange } from './controls';
import { toHex } from './measure';
import PropName from './prop-name.vue';

const { variable, range, value, own } = defineProps<{
    variable: ApiVariable;
    /** `4px 20px`, or `true` for a colour. */
    range: string | true;
    /** What `vars` holds; `undefined` is untouched. */
    value: string | number | undefined;
    /** What the component has by itself now: a number of the slider's unit, or `#00bcd4`. */
    own: number | string | undefined;
}>();

const emit = defineEmits<{
    /** The new value, as `vars` takes it; `undefined` gives the component its own back. */
    change: [value: string | number | undefined];
}>();

const fieldId = useId();

const slider = computed(() =>
    range === true ? undefined : (readRange(range) ?? { min: 0, max: 1, step: 0.01, unit: '' })
);

/** Where the slider stands: in the middle where nobody can tell. */
const position = computed(() => {
    const { min, max } = slider.value ?? { min: 0, max: 1 };
    return value === undefined ? (own ?? (min + max) / 2) : Number.parseFloat(String(value));
});

const color = computed(() => (value === undefined ? own : toHex(String(value))));

/** What is said beside the name: the value, or what the component has without one. */
const said = computed(() => {
    if (value !== undefined) return String(value);
    return own === undefined ? 'unset' : `unset: ${own}${slider.value?.unit ?? ''}`;
});

const field = useTemplateRef<HTMLInputElement>('field');

/** Takes the value away. The button goes with it, so the focus moves to the field. */
const unset = (): void => {
    emit('change', undefined);
    field.value?.focus();
};

const slide = (event: Event): void => {
    const amount = (event.target as HTMLInputElement).valueAsNumber;
    emit('change', variable.type === 'number' ? amount : `${amount}${slider.value?.unit ?? ''}`);
};

const paint = (event: Event): void => {
    const hex = toHex((event.target as HTMLInputElement).value);
    const painted = hex && variable.type === 'triplet' ? toTriplet(hex) : hex;
    if (painted !== undefined) emit('change', painted);
};
</script>

<template>
    <div class="demo-control demo-variable" :class="{ 'demo-is-set': value !== undefined }">
        <div class="demo-control-head">
            <label :for="fieldId" class="demo-control-name"
                ><PropName :name="variable.name"
            /></label>
            <ControlHelp :id="`${fieldId}-help`" :prop="variable" />
            <output :for="fieldId" aria-hidden="true">{{ said }}</output>
            <button
                v-if="value !== undefined"
                type="button"
                :aria-label="`Unset ${variable.name}`"
                @click="unset"
            >
                unset
            </button>
        </div>
        <input
            v-if="slider"
            :id="fieldId"
            ref="field"
            type="range"
            :aria-describedby="`${fieldId}-help`"
            :min="slider.min"
            :max="slider.max"
            :step="slider.step"
            :value="position"
            :aria-valuetext="said"
            @input="slide"
        />
        <input
            v-else
            :id="fieldId"
            ref="field"
            type="color"
            :class="{ 'demo-no-color': color === undefined }"
            :aria-describedby="`${fieldId}-help`"
            :value="color ?? '#000000'"
            @input="paint"
        />
    </div>
</template>
