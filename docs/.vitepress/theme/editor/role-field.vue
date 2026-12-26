<script setup lang="ts">
/** One role of the page that is being changed: its colours, and what its contrast says. */
import { computed, nextTick, useId, useTemplateRef } from 'vue';
import ColorPair from './color-pair.vue';
import {
    type Advice,
    adviceFor,
    checksOf,
    formatRatio,
    type PageColors,
    resolveRole,
    type Role,
    type RoleColors
} from './model';

const { role, page } = defineProps<{
    role: Role;
    /** The roles of the page: a role is judged on its surface. */
    page: PageColors;
}>();

const emit = defineEmits<{
    /** Some colours of the role. */
    change: [colors: Partial<RoleColors>];
    /** A pair under the pointer, on both pages, or none. */
    engage: [isOn: boolean];
}>();

/** The name of each role and what it is for, in the words of the page "Theming". */
const NAMES: Record<Role, [string, string]> = {
    primary: ['Primary', 'the main action'],
    secondary: ['Secondary', 'the others'],
    success: ['Success', 'done, right'],
    error: ['Error', 'wrong, dangerous'],
    surface: ['Surface', 'the page and the boxes on it']
};

const titleId = useId();

const switchId = useId();

const colors = computed(() => resolveRole(page[role]));

const advice = computed(() => adviceFor(page, role));

/** "text 6.4, engaged 10.4, on the page 6.4, there under the pointer 8.7". */
const ratios = computed(() => {
    const words = {
        text: 'text',
        active: 'engaged',
        page: 'on the page',
        tint: 'there under the pointer'
    };
    return checksOf(page, role)
        .map(({ pair, ratio, limit }) => `${words[pair]} ${formatRatio(ratio, limit)}`)
        .join(', ');
});

const box = useTemplateRef<HTMLElement>('box');

/** The button goes with its fault: the focus stays with the role. */
const cure = async ({ change }: NonNullable<Advice['cure']>): Promise<void> => {
    emit('change', change);
    await nextTick();
    box.value?.focus();
};
</script>

<template>
    <section ref="box" class="theme-role" :aria-labelledby="titleId" tabindex="-1">
        <h3 :id="titleId">
            {{ NAMES[role][0] }} <small>{{ NAMES[role][1] }}</small>
        </h3>
        <ColorPair
            label="Colour"
            :name="`${NAMES[role][0]}, colour`"
            :color="colors.color"
            :text="page[role].text"
            :has-text="role !== 'surface'"
            @color="emit('change', { color: $event })"
            @text="emit('change', { text: $event })"
        />
        <ColorPair
            v-if="role === 'surface'"
            label="Text"
            :name="`${NAMES[role][0]}, text`"
            :color="colors.text"
            @color="emit('change', { text: $event })"
        />
        <ColorPair
            v-if="colors.active"
            label="Engaged"
            :name="`${NAMES[role][0]}, engaged`"
            :color="colors.active"
            :text="page[role].activeText"
            has-text
            @color="emit('change', { active: $event })"
            @text="emit('change', { activeText: $event })"
        />
        <div class="demo-boolean">
            <label :for="switchId">
                <input
                    :id="switchId"
                    type="checkbox"
                    role="switch"
                    :checked="colors.active !== undefined"
                    @change="emit('engage', ($event.target as HTMLInputElement).checked)"
                />
                <span>Another colour under the pointer</span>
            </label>
        </div>
        <!-- A sign, a sentence and the number: never colour alone. -->
        <p v-for="{ words, cure: way } in advice" :key="words" class="theme-weak">
            <span>⚠︎ {{ words }}</span>
            <button v-if="way" type="button" @click="cure(way)">{{ way.label }}</button>
        </p>
        <p v-if="advice.length === 0" class="theme-good">✓ Contrast: {{ ratios }}</p>
    </section>
</template>
