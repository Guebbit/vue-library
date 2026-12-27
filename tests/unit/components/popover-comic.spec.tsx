/**
 * `UiPopoverComic`: its voices, when a few words stand bare, and that it says its own name. Parts,
 * attributes and `open` are proved in `popover.spec.tsx`, with the same functions; what opens is
 * `tests/browser/keyboard/popover-comic.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { UiPopoverComic } from '@guebbit/vue-ui/popover-comic';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const show = (template: string): VueWrapper => mount({ components: { UiPopoverComic }, template });

/** The classes of the balloon. */
const lookOf = (props: string): string[] =>
    show(`<div><UiPopoverComic id="a" ${props}>x</UiPopoverComic></div>`).get('#a').classes();

describe('voice', () => {
    it.each([
        ['', []],
        ['voice="speech"', []],
        ['voice="thought"', ['popover-comic-thought']],
        [
            'voice="shout" variant="outlined" tooltip',
            ['popover-outlined', 'popover-tooltip', 'popover-comic-shout']
        ]
    ])('%s', (props, classes) => {
        const [root, ...others] = lookOf(props);

        expect(root).toBe('popover-comic');
        expect(others.toSorted()).toEqual(classes.toSorted());
    });
});

it.each([
    ['a few words', '', 'Few words', ['popover-content']],
    ['a few words in a tooltip', 'tooltip', 'Few words', []],
    ['121 letters in a tooltip', 'tooltip', 'x'.repeat(121), ['popover-content']],
    ['a tooltip with a title', 'tooltip title="T"', 'x', ['popover-header', 'popover-content']]
])('%s: the parts', (_, props, text, parts) => {
    const wrapper = show(`<UiPopoverComic id="a" ${props}>${text}</UiPopoverComic>`);

    expect(wrapper.findAll('.popover-comic > *').map((part) => part.classes().join(' '))).toEqual(
        parts
    );
});

it('`in-page` is no popover, and warns once about `open`', () => {
    const warnings = collectWarnings();
    const wrapper = show('<div><UiPopoverComic in-page open>x</UiPopoverComic></div>');

    expect(wrapper.get('.popover-comic').attributes('popover')).toBeUndefined();
    expect(warnings).toEqual([expect.stringMatching(/^UiPopoverComic.*leave out `open`/)]);
});

it('its text takes attributes beside css-ui’s class, in a tooltip too', () => {
    const wrapper = show(
        `<div><UiPopoverComic id="a" tooltip :content-attrs="{ class: 'mine', tabindex: 0 }">x</UiPopoverComic></div>`
    );

    expect(wrapper.get('.popover-comic > *').attributes()).toEqual({
        class: 'popover-content mine',
        tabindex: '0'
    });
});

it('writes its variables on the balloon', () => {
    const wrapper = show(
        `<div><UiPopoverComic id="a" :vars="{ dots: '0px' }">x</UiPopoverComic></div>`
    );

    expect(
        wrapper.get<HTMLElement>('#a').element.style.getPropertyValue('--popover-comic-dots')
    ).toBe('0px');
});

it('the server draws it closed, and it wakes up in silence', async () => {
    const { html, unmount } = await hydrate({
        render: () => (
            <UiPopoverComic id="a" voice="shout" title="T">
                x
            </UiPopoverComic>
        )
    });

    expect(html).toContain('<div popover');
    unmount();
});
