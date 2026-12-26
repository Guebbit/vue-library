/**
 * `UiAnimationScrollDownArrow`: a link or a box, its words and its name. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiAnimationScrollDownArrow } from '@guebbit/vue-ui/animation-scroll-down-arrow';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiAnimationScrollDownArrow },
    setup,
    template
});

const NAMELESS =
    'UiAnimationScrollDownArrow: a link without words has no name for a screen reader: write words in it, or set `label`.';

const NO_LINK =
    'UiAnimationScrollDownArrow: `label` is written on a link or a button only: a plain element cannot carry a name.';

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

const CHEVRONS = '<div></div><div></div><div></div>';

describe('the root', () => {
    it('changes with `href`, and so does its name', async () => {
        const warnings = collectWarnings();
        const href = ref<string | undefined>('#next');
        const wrapper = mount(() => <UiAnimationScrollDownArrow href={href.value} label="Down" />);
        const link = { href: '#next', class: 'animation-scroll-down-arrow', 'aria-label': 'Down' };

        expect(wrapper.html()).toMatch(/^<a /);
        expect(wrapper.attributes()).toEqual(link);

        href.value = undefined;
        await nextTick();
        expect(wrapper.html()).toMatch(/^<div /);
        expect(wrapper.attributes()).toEqual({
            class: 'animation-scroll-down-arrow',
            'aria-hidden': 'true'
        });

        href.value = '#next';
        await nextTick();
        expect(wrapper.html()).toMatch(/^<a /);
        expect(wrapper.attributes()).toEqual(link);
        expect(warnings).toEqual([NO_LINK]);
    });

    it('as a disabled link has no address, keeps its name and does not answer', () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiAnimationScrollDownArrow href="#next" disabled label="Down" onClick={onClick} />
        ));

        wrapper.find('a').element.click();

        expect(wrapper.attributes()).toEqual({
            role: 'link',
            'aria-disabled': 'true',
            'aria-label': 'Down',
            class: 'animation-scroll-down-arrow disabled'
        });
        expect(onClick).not.toHaveBeenCalled();
    });

    it('as a disabled box has the class and no state', () => {
        expect(mount(() => <UiAnimationScrollDownArrow disabled />).attributes()).toEqual({
            class: 'animation-scroll-down-arrow disabled',
            'aria-hidden': 'true'
        });
    });

    it('takes the app’s name and style beside its own', () => {
        const wrapper = mount(() => (
            <UiAnimationScrollDownArrow
                href="#next"
                label="Down"
                aria-label="Mine"
                vars={{ size: '40px' }}
                style="top: 1px"
            />
        ));

        expect(wrapper.attributes('aria-label')).toBe('Mine');
        expect(wrapper.attributes('style')).toBe(
            '--animation-scroll-down-arrow-size: 40px; top: 1px;'
        );
    });
});

describe('the words', () => {
    it.each(['', '<!-- later -->', '{{ " " }}', '<b v-if="false" />'])(
        'have no element when the slot holds %o',
        (slot) => {
            expect(htmlOf(`<UiAnimationScrollDownArrow>${slot}</UiAnimationScrollDownArrow>`)).toBe(
                `<div class="animation-scroll-down-arrow" aria-hidden="true">${CHEVRONS}</div>`
            );
        }
    );

    it('are read when there is no link, so the box is not hidden', () => {
        const wrapper = mount(() => <UiAnimationScrollDownArrow>Down</UiAnimationScrollDownArrow>);

        expect(wrapper.attributes()).not.toHaveProperty('aria-hidden');
    });

    it('stand after the three chevrons, an icon alone too', () => {
        expect(htmlOf('<UiAnimationScrollDownArrow><svg /></UiAnimationScrollDownArrow>')).toBe(
            `<div class="animation-scroll-down-arrow">${CHEVRONS}<span class="scroll-down-text"><svg></svg></span></div>`
        );
    });
});

describe('the name of the link', () => {
    it.each(['', 'label="  "', 'disabled'])('is missed once with `%s`', (attributes) => {
        const warnings = collectWarnings();

        mount(page(`<UiAnimationScrollDownArrow href="#next" ${attributes} />`));
        mount(
            page(
                `<UiAnimationScrollDownArrow href="#next" ${attributes}><svg /></UiAnimationScrollDownArrow>`
            )
        );

        expect(warnings).toEqual([NAMELESS]);
    });

    it('is missed when the words go away', async () => {
        const warnings = collectWarnings();
        const hasWords = ref(true);
        mount(
            page(
                '<UiAnimationScrollDownArrow href="#next"><b v-if="hasWords">Down</b></UiAnimationScrollDownArrow>',
                () => ({ hasWords })
            )
        );
        expect(warnings).toEqual([]);

        hasWords.value = false;
        await nextTick();

        expect(warnings).toEqual([NAMELESS]);
    });

    it.each([
        '<UiAnimationScrollDownArrow href="#next">Down</UiAnimationScrollDownArrow>',
        '<UiAnimationScrollDownArrow href="#next" label="Down" />',
        '<UiAnimationScrollDownArrow href="#next" aria-label="Down" />',
        '<UiAnimationScrollDownArrow href="#next" aria-labelledby="title" />',
        '<UiAnimationScrollDownArrow href="#next" title="Down" />',
        '<UiAnimationScrollDownArrow href="#next"><img src="/a.svg" alt="Down"></UiAnimationScrollDownArrow>',
        '<UiAnimationScrollDownArrow href="#next"><svg aria-label="Down" /></UiAnimationScrollDownArrow>',
        '<UiAnimationScrollDownArrow />'
    ])('is there, or not needed: %s', (template) => {
        const warnings = collectWarnings();

        mount(page(template));

        expect(warnings).toEqual([]);
    });
});

describe('a button in the slot', () => {
    it('is refused in a link', () => {
        const warnings = collectWarnings();

        mount(
            page(
                '<UiAnimationScrollDownArrow href="#next"><button>Down</button></UiAnimationScrollDownArrow>'
            )
        );
        mount(
            page(
                '<UiAnimationScrollDownArrow href="#next"><button>Down</button></UiAnimationScrollDownArrow>'
            )
        );

        expect(warnings).toHaveLength(1);
        expect(warnings[0]).toContain('a link cannot hold another link or a control');
    });

    it('is fine in a box', () => {
        const warnings = collectWarnings();

        mount(
            page('<UiAnimationScrollDownArrow><button>Down</button></UiAnimationScrollDownArrow>')
        );

        expect(warnings).toEqual([]);
    });
});
