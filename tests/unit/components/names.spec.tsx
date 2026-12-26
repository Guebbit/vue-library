/**
 * Components whose name is a prop, `label`: an `aria-labelledby` names them as well, and one of the
 * two has to be there.
 */
import { mount } from '@vue/test-utils';
import { type Component, h } from 'vue';
import { describe, expect, it } from 'vitest';
import {
    UiButtonGroup,
    UiCardCountdown,
    UiField,
    UiInputChoiceRating,
    UiPanelStrips,
    UiPanelWall,
    UiProgressCircularCss,
    UiProgressCircularSvg
} from '@guebbit/vue-ui';
import { collectWarnings } from '../../support/unit/warnings';

/** Each with what it needs beside a name. */
const named: [string, Component, Record<string, unknown>][] = [
    ['UiButtonGroup', UiButtonGroup, {}],
    ['UiCardCountdown', UiCardCountdown, {}],
    ['UiPanelStrips', UiPanelStrips, { mode: 'links', items: [{ title: 'A', href: '#' }] }],
    ['UiPanelWall', UiPanelWall, { items: [] }],
    ['UiProgressCircularCss', UiProgressCircularCss, { value: 40 }],
    ['UiProgressCircularSvg', UiProgressCircularSvg, { value: 40 }]
];

/** The root as drawn, and what was said about its name. */
const draw = (component: Component, props: Record<string, unknown>) => {
    const warnings = collectWarnings();
    const wrapper = mount(component, { props, attachTo: document.body });
    const attributes = wrapper.attributes();
    wrapper.unmount();
    return { attributes, about: warnings.filter((text) => /`label`|"label"/.test(text)) };
};

describe('a name by `label` or `aria-labelledby`', () => {
    it.each(named)('%s takes the id of a heading', (_name, component, props) => {
        const { attributes, about } = draw(component, { ...props, 'aria-labelledby': 'heading' });

        expect(attributes['aria-labelledby']).toBe('heading');
        expect(attributes).not.toHaveProperty('aria-label');
        expect(about).toEqual([]);
    });

    it.each(named)('%s says once that it has none', (name, component, props) => {
        const { about } = draw(component, props);

        expect(about).toHaveLength(1);
        expect(about[0]).toContain(`${name}: `);
    });
});

it('a rating takes the name of its field, once', () => {
    const warnings = collectWarnings();
    const wrapper = mount(
        () => h(UiField, { label: 'Service', group: true }, () => h(UiInputChoiceRating)),
        { attachTo: document.body }
    );
    const rating = wrapper.get('[role="radiogroup"]');

    // The name is the legend of the group it stands in.
    const legend = rating.element.closest('fieldset')?.querySelector(':scope > legend');

    expect(legend?.textContent).toBe('Service');
    expect(rating.attributes()).not.toHaveProperty('aria-label');
    expect(warnings).toEqual([]);
    wrapper.unmount();
});
