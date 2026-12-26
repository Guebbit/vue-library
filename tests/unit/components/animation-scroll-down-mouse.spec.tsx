/**
 * `UiAnimationScrollDownMouse`: a link or a box, its glyph and its name. That the markup
 * equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiAnimationScrollDownMouse } from '@guebbit/vue-ui/animation-scroll-down-mouse';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiAnimationScrollDownMouse },
    template
});

const NAMELESS =
    'UiAnimationScrollDownMouse: a link without words has no name for a screen reader: set `label`.';

const NO_LINK =
    'UiAnimationScrollDownMouse: `label` is written on a link or a button only: a plain element cannot carry a name.';

describe('the root', () => {
    it('changes with `href`, and so does its name', async () => {
        const warnings = collectWarnings();
        const href = ref<string | undefined>('#next');
        const wrapper = mount(() => <UiAnimationScrollDownMouse href={href.value} label="Down" />);
        const link = { href: '#next', class: 'animation-scroll-down-mouse', 'aria-label': 'Down' };

        expect(wrapper.html()).toMatch(/^<a /);
        expect(wrapper.attributes()).toEqual(link);

        href.value = undefined;
        await nextTick();
        expect(wrapper.html()).toMatch(/^<div /);
        expect(wrapper.attributes()).toEqual({
            class: 'animation-scroll-down-mouse',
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
            <UiAnimationScrollDownMouse href="#next" disabled label="Down" onClick={onClick} />
        ));

        wrapper.find('a').element.click();

        expect(wrapper.attributes()).toEqual({
            role: 'link',
            'aria-disabled': 'true',
            'aria-label': 'Down',
            class: 'animation-scroll-down-mouse'
        });
        expect(onClick).not.toHaveBeenCalled();
    });

    it('as a disabled box has the class and no state', () => {
        expect(mount(() => <UiAnimationScrollDownMouse disabled />).attributes()).toEqual({
            class: 'animation-scroll-down-mouse disabled',
            'aria-hidden': 'true'
        });
    });

    it('takes the app’s name and style beside its own', () => {
        const wrapper = mount(() => (
            <UiAnimationScrollDownMouse
                href="#next"
                label="Down"
                aria-label="Mine"
                vars={{ size: '40px' }}
                style="top: 1px"
            />
        ));

        expect(wrapper.attributes('aria-label')).toBe('Mine');
        expect(wrapper.attributes('style')).toBe(
            '--animation-scroll-down-mouse-size: 40px; top: 1px;'
        );
    });
});

describe('the glyph', () => {
    it('writes its class and its character together', async () => {
        const glyph = ref('↓');
        const wrapper = mount(() => <UiAnimationScrollDownMouse glyph={glyph.value} />);

        expect(wrapper.html({ raw: true })).toBe(
            '<div class="animation-scroll-down-mouse mouse-custom-dot" aria-hidden="true"><span data-label="↓"></span></div>'
        );

        glyph.value = '';
        await nextTick();
        expect(wrapper.html({ raw: true })).toBe(
            '<div class="animation-scroll-down-mouse" aria-hidden="true"><span></span></div>'
        );
    });
});

describe('the name of the link', () => {
    it.each(['', 'label="  "', 'glyph="↓"', 'disabled'])(
        'is missed once with `%s`',
        (attributes) => {
            const warnings = collectWarnings();

            mount(page(`<UiAnimationScrollDownMouse href="#next" ${attributes} />`));
            mount(page(`<UiAnimationScrollDownMouse href="#next" ${attributes} />`));

            expect(warnings).toEqual([NAMELESS]);
        }
    );

    it('is missed when the label is emptied', async () => {
        const warnings = collectWarnings();
        const label = ref('Down');
        mount(() => <UiAnimationScrollDownMouse href="#next" label={label.value} />);
        expect(warnings).toEqual([]);

        label.value = '';
        await nextTick();

        expect(warnings).toEqual([NAMELESS]);
    });

    it.each([
        'href="#next" label="Down"',
        'href="#next" aria-label="Down"',
        'href="#next" aria-labelledby="title"',
        'href="#next" title="Down"',
        ''
    ])('is there, or not needed: `%s`', (attributes) => {
        const warnings = collectWarnings();

        mount(page(`<UiAnimationScrollDownMouse ${attributes} />`));

        expect(warnings).toEqual([]);
    });
});
