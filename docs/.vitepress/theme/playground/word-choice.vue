<script setup lang="ts">
/** Words side by side, one of them chosen: native radios, so the arrow keys come by themselves. */
import { ref, useId } from 'vue';
import type { Word } from './rule';

defineProps<{
    words: Word[];
    /** The place of the chosen one. */
    chosen: number;
    /** The words are colour roles: a round shows each. */
    hasRounds: boolean;
}>();

defineEmits<{
    /** The value of the pressed word. */
    choose: [value: unknown];
}>();

defineSlots<{
    /** Behind a word, in its frame. */
    after?: (scope: { index: number }) => unknown;
}>();

const groupId = useId();

/** A key moved the focus here. Safari does not say so: a radio reached by an arrow has no `:focus-visible`. */
const isByKey = ref(false);
</script>

<template>
    <div class="demo-words" :class="{ 'demo-by-key': isByKey }">
        <label
            v-for="({ name, value, isUnset, isResting }, index) in words"
            :key="name"
            :for="`${groupId}-${index}`"
            class="demo-word"
            :class="{ 'demo-word-unset': isUnset }"
        >
            <input
                :id="`${groupId}-${index}`"
                type="radio"
                :name="groupId"
                :checked="index === chosen"
                @change="$emit('choose', value)"
                @keyup="isByKey = true"
                @blur="isByKey = false"
            />
            <!-- The one place that shows a colour of the theme, and means to. -->
            <i
                v-if="hasRounds"
                class="demo-round"
                :class="{ 'demo-round-none': isUnset }"
                :style="isUnset ? undefined : { background: `rgb(var(--${name}))` }"
            />
            <span>{{ name }} <span v-if="isResting" class="visually-hidden">(default)</span></span>
            <slot name="after" :index="index" />
        </label>
    </div>
</template>
