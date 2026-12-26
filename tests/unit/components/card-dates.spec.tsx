/**
 * The date that is still loading, in every component that takes one: `null` and `undefined` draw the
 * card without a date and say nothing, and the date is drawn when it comes.
 */
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import * as library from '@guebbit/vue-ui';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

const DATED = [
    'UiCardCalendar',
    'UiCardEventLite',
    'UiCardEventLong',
    'UiCardEventMinimal',
    'UiPanelTimelineTreeSlot'
] as const;

const cases = DATED.flatMap((name) => [null, undefined].map((date) => ({ name, date })));

describe('a date that is not there yet', () => {
    it.each(cases)('$name takes $date in silence, and then the date', async ({ name, date }) => {
        const warnings = collectWarnings();
        const component = asStub<Record<string, Component>>(library)[name];
        const wrapper = mount(component, {
            props: { date, title: 'Fair', locale: null, timeZone: null },
            ...(name === 'UiPanelTimelineTreeSlot' && { attrs: { title: undefined } })
        });

        expect(wrapper.find('time').exists()).toBe(false);

        await wrapper.setProps({ date: '2026-12-25' });

        expect(wrapper.get('time').attributes('datetime')).toBe('2026-12-25');
        expect(wrapper.get('time').attributes('aria-label')).toBe('Friday, December 25, 2026');
        expect(warnings.filter((warning) => /date|locale|zone|prop/i.test(warning))).toEqual([]);
    });
});
