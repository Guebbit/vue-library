<script setup lang="ts">
/**
 * Vue's own `key` and `ref` on every kind of component, and what the ref gives. Compiled by
 * `npm run type-check` with `strictTemplates`, as in an app that asks for it. Never run.
 */
import { useTemplateRef } from 'vue';
import { expectTypeOf } from 'vitest';
import { UiButton, UiButtonGroup, UiHighlightLine, UiInput } from '@guebbit/vue-ui';

const generic = useTemplateRef('generic');

const field = useTemplateRef('field');

const wrapper = useTemplateRef('wrapper');

/** A list that nobody may change, as a store gives it. */
const chosen: readonly string[] = ['left'];

expectTypeOf(generic.value?.$el).toEqualTypeOf<HTMLElement | undefined>();

expectTypeOf(field.value?.$el).toEqualTypeOf<HTMLElement | undefined>();

expectTypeOf(wrapper.value?.$el).toEqualTypeOf<HTMLElement | undefined>();
</script>

<template>
    <UiButton key="a" interestfor="tip" popovertarget="menu">Go</UiButton>
    <UiButtonGroup key="b" ref="generic" label="G" :model-value="chosen" multiple />
    <UiInput key="c" ref="field" label="Name" />
    <UiHighlightLine key="d" ref="wrapper" position="bottom" as="button" popovertarget="menu">
        Go
    </UiHighlightLine>

    <!-- @vue-expect-error no such prop: the check is on -->
    <UiButton nope="x" />
</template>
