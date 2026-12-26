<script setup lang="ts">
/** One live component, a control for each of its props, and the code a reader would write. */
import { useData } from 'vitepress';
import {
    type Component,
    type ComponentPublicInstance,
    computed,
    onBeforeUnmount,
    onMounted,
    ref,
    shallowRef,
    useTemplateRef,
    watch
} from 'vue';
import type { ApiComponent, ApiProp, PropGroup } from '../../../../scripts/docs/api/types';
import DemoFrame from '../demo/demo-frame.vue';
import { line } from '../editor/state';
import ControlGroup from './control-group.vue';
import { clashesOf, readRange, writtenSide } from './controls';
import './controls.css';
import { highlight } from './highlight';
import InlineText from './inline-text.vue';
import { measureVariables } from './measure';
import { modelsOf, type PlaygroundSource, printPlayground } from './print';
import PropControl from './prop-control.vue';
import { controlOf, type ControlSettings, GROUPS, type Playground } from './rule';
import { firstValues, type Values, withChange, withValue } from './state';
import VariableControl from './variable-control.vue';

const {
    view,
    settings = {},
    component,
    groups,
    source
} = defineProps<{
    /** The example file around the component. It takes `values`. */
    view: Component;
    /** Of the `controls` file. */
    settings?: ControlSettings;
    component: ApiComponent;
    /** The group of each prop. */
    groups: Record<string, PropGroup>;
    source: PlaygroundSource;
    /** Its id in Storybook. */
    story?: string;
}>();

const playground = computed<Playground>(() => ({ component, settings }));

const start = (): Values => firstValues(settings);

const values = shallowRef(start());

const isCodeOpen = ref(true);

/** A new round mounts the component again, so that what it keeps for itself starts over too. */
const round = ref(0);

const models = computed(() => modelsOf(component));

const setValue = (name: string, value: unknown): void => {
    values.value = withValue(values.value, name, value, playground.value);
};

const change = (prop: ApiProp, value: unknown): void => {
    values.value = withChange(values.value, prop, value, playground.value);
};

/** What `vars` holds. */
const heldVariables = computed(
    () => (values.value.vars ?? {}) as Record<string, string | number | undefined>
);

const setVariable = (name: string, value: string | number | undefined): void => {
    const vars = Object.entries({ ...heldVariables.value, [name]: value }).filter(
        ([, one]) => one !== undefined
    );
    setValue('vars', vars.length > 0 ? Object.fromEntries(vars) : undefined);
};

/** What the example file gets: the values, and a listener for each one the component sends back. */
const bound = computed(() => ({
    ...values.value,
    ...Object.fromEntries(
        models.value.map(({ name }) => [
            `onUpdate:${name}`,
            (value: unknown) => setValue(name, value)
        ])
    )
}));

const controls = computed(() =>
    component.props.flatMap((prop) => {
        const control = controlOf(prop, settings);
        return control === undefined || control === 'sliders' || control === 'reason'
            ? []
            : [{ prop, control }];
    })
);

/** With so few controls nothing is gained by folding. */
const FEW = 8;

/** The groups with something in them. Yes or no needs no line of its own: the switches come last. */
const panel = computed(() =>
    (Object.keys(GROUPS) as PropGroup[])
        .map((group) => {
            const own = controls.value.filter(({ prop }) => groups[prop.name] === group);
            return {
                title: GROUPS[group],
                names: own.map(({ prop }) => prop.name),
                rows: own.filter(({ control }) => control !== 'switch'),
                switches: own.filter(({ control }) => control === 'switch')
            };
        })
        .filter(({ names }) => names.length > 0)
);

/** The variables to show, in the order of the `controls` file. */
const variables = computed(() =>
    component.props.some((prop) => controlOf(prop, settings) === 'sliders')
        ? Object.entries(settings.vars ?? {}).flatMap(([name, range]) => {
              const variable = component.variables.find((candidate) => candidate.name === name);
              return variable ? [{ variable, range }] : [];
          })
        : []
);

/** How many props of a group have a value. */
const countSet = (names: string[]): number =>
    names.filter((name) => values.value[name] !== undefined).length;

const code = computed(() =>
    printPlayground(source, component, {
        values: values.value,
        samples: settings.samples ?? {},
        base: import.meta.env.BASE_URL
    }).trimEnd()
);

const pieces = computed(() => highlight(code.value));

/** The props, and the words of a prop, without a control: "`to`, it takes a route of your app." */
const missing = computed(() =>
    Object.entries(settings.skip ?? {}).map(([name, reason]) => ({
        name: writtenSide(name),
        reason: `${reason.charAt(0).toLowerCase()}${reason.slice(1)}`
    }))
);

const live = useTemplateRef<HTMLElement>('live');

/** The component on the stage. With another tag it is another element. */
const findRoot = (): Element | undefined => {
    const className = component.parts.find(({ part }) => part === 'root')?.class;
    return (
        (className && live.value?.getElementsByClassName(className)[0]) ||
        (live.value?.firstElementChild ?? undefined)
    );
};

const variableGroup = useTemplateRef<ComponentPublicInstance>('variableGroup');

/** What the component has by itself of each variable, in their order. */
const own = shallowRef<ReturnType<typeof measureVariables>>([]);

const measure = (): void => {
    const root = findRoot();
    own.value = root
        ? measureVariables(
              root,
              variables.value.map(({ variable: { css, type }, range }) => ({
                  css,
                  unit: range === true ? undefined : (readRange(range)?.unit ?? ''),
                  isTriplet: type === 'triplet'
              }))
          )
        : [];
};

let frame = 0;

/**
 * Measures before the next picture, however much changes until then. Nobody sees a closed group: it
 * is measured as it opens.
 */
const measureSoon = (): void => {
    cancelAnimationFrame(frame);
    if ((variableGroup.value?.$el as HTMLDetailsElement | undefined)?.open)
        frame = requestAnimationFrame(measure);
};

const { isDark } = useData();

onMounted(measure);
onBeforeUnmount(() => {
    cancelAnimationFrame(frame);
});
watch([values, isDark, line], measureSoon, { flush: 'post' });

const reset = (): void => {
    values.value = start();
    round.value += 1;
};
</script>

<template>
    <DemoFrame
        v-model:code-open="isCodeOpen"
        :story="story"
        :label="`Playground of ${component.name}`"
        holds-stage
    >
        <template #bar><button type="button" @click="reset">Reset</button></template>
        <template #panel>
            <!-- Firefox would give a reloaded page its old choices back, and the component none. -->
            <form class="demo-panel" aria-label="Props" autocomplete="off" @submit.prevent>
                <ControlGroup
                    v-for="({ title, names, rows, switches }, index) in panel"
                    :key="title"
                    :title="title"
                    :names="names"
                    :set-count="countSet(names)"
                    :starts-open="index === 0 || controls.length <= FEW"
                >
                    <div
                        v-for="part in [rows, switches].filter((list) => list.length > 0)"
                        :key="part === rows ? 'rows' : 'switches'"
                        :class="part === rows ? 'demo-rows' : 'demo-booleans'"
                    >
                        <PropControl
                            v-for="{ prop, control } in part"
                            :key="prop.name"
                            :prop="prop"
                            :control="control"
                            :settings="settings"
                            :value="values[prop.name]"
                            :clashes="clashesOf(prop.name, values, playground)"
                            @change="change(prop, $event)"
                        />
                    </div>
                </ControlGroup>
                <ControlGroup
                    v-if="variables.length > 0"
                    ref="variableGroup"
                    title="Variables"
                    :names="variables.map(({ variable }) => variable.name)"
                    :set-count="Object.keys(heldVariables).length"
                    :starts-open="panel.length === 0"
                    @toggle="measureSoon"
                >
                    <div class="demo-variables">
                        <VariableControl
                            v-for="({ variable, range }, index) in variables"
                            :key="`${round}-${variable.name}`"
                            :variable="variable"
                            :range="range"
                            :value="heldVariables[variable.name]"
                            :own="own[index]"
                            @change="setVariable(variable.name, $event)"
                        />
                    </div>
                </ControlGroup>
                <ControlGroup
                    v-if="missing.length > 0"
                    title="Not here"
                    :names="missing.map(({ name }) => name)"
                >
                    <p v-for="{ name, reason } in missing" :key="name" class="demo-missing">
                        <code>{{ name }}</code>, <InlineText :text="reason" />
                    </p>
                </ControlGroup>
            </form>
        </template>
        <template #default>
            <div class="demo-tiles demo-tiles-wide">
                <div class="demo-tile">
                    <!-- A length in `em` waits for a size that takes its time. -->
                    <div ref="live" class="demo-live vp-raw" @transitionend="measureSoon">
                        <component :is="view" :key="round" :values="bound" />
                    </div>
                </div>
            </div>
        </template>
        <template #code>
            <!-- VitePress's own markup of a block of code: its copy button answers to it. -->
            <div class="language-vue">
                <button type="button" title="Copy Code" class="copy" />
                <span class="lang">vue</span>
                <pre class="vp-code"><code><span
                    v-for="({ text, colors }, index) in pieces"
                    :key="index"
                    :style="colors && { '--shiki-light': colors[0], '--shiki-dark': colors[1] }"
                >{{ text }}</span></code></pre>
            </div>
        </template>
    </DemoFrame>
</template>
