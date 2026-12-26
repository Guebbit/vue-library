/**
 * `UiTypographySpecialTitle` and its part: one real heading, a picture that stays one address, and the
 * treatments that cancel each other. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it } from 'vitest';
import {
    UiTypographySpecialTitle,
    UiTypographySpecialTitlePart,
    type UiTypographySpecialTitlePartProps,
    type UiTypographySpecialTitleProps
} from '@guebbit/vue-ui/typography-special-title';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const IMAGE = '--typography-special-title-image';

/** A title of level 3 with a word in it. */
const title = (
    props: Partial<UiTypographySpecialTitleProps> = {},
    attrs: Record<string, unknown> = {},
    slots: Record<string, unknown> = {}
) =>
    mount(UiTypographySpecialTitle, {
        props: { headingLevel: 3, ...props },
        attrs,
        slots: { default: () => 'Solstice', ...slots }
    });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiTypographySpecialTitle, UiTypographySpecialTitlePart },
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

/** A drawing, as an app writes it. */
const drawing = () => <svg aria-hidden="true" />;

/** The warnings of a title, after it was drawn twice. */
const warningsOf = async (
    props: Partial<UiTypographySpecialTitleProps>,
    slots: Record<string, unknown> = {}
): Promise<string[]> => {
    const warnings = collectWarnings();
    const wrapper = title(props, {}, slots);
    await wrapper.setProps({ active: true });
    return warnings;
};

describe('the heading', () => {
    it.each([1, 6] as const)('is of level %i, with one class and nothing else', (headingLevel) => {
        expect(title({ headingLevel }).html({ raw: true })).toMatch(
            new RegExp(
                `^<h${headingLevel} class="typography-special-title">Solstice(<!--.*-->)?</h${headingLevel}>$`
            )
        );
    });

    it('takes everything of the app', () => {
        const wrapper = title(
            { vars: { depth: '0.2em' }, src: '/moon.svg' },
            { id: 'top', class: 'mine', style: 'font-size: 2em' }
        );

        expect(wrapper.attributes()).toMatchObject({
            id: 'top',
            class: 'typography-special-title title-with-picture mine'
        });
        const { style } = wrapper.element as HTMLElement;
        expect(style.getPropertyValue('--typography-special-title-depth')).toBe('0.2em');
        expect(style.getPropertyValue(IMAGE)).toBe("url('/moon.svg')");
        expect(style.fontSize).toBe('2em');
    });

    it('wakes up as the server wrote it', async () => {
        const { html, place, unmount } = await hydrate({
            render: () => (
                <UiTypographySpecialTitle headingLevel={2} src="/a (1).svg" animate="hover">
                    <a href="#use">Doors</a>
                    <UiTypographySpecialTitlePart when="appear">open</UiTypographySpecialTitlePart>
                    <UiTypographySpecialTitlePart>at nine</UiTypographySpecialTitlePart>
                </UiTypographySpecialTitle>
            )
        });

        expect(place.querySelector('h2')?.children).toHaveLength(3);
        expect(html).not.toMatch(/(class|style)=""/);
        unmount();
    });
});

describe('the picture', () => {
    it('lies behind the text unless told', () => {
        expect(title({ src: '/a.svg' }).classes()).toEqual([
            'typography-special-title',
            'title-with-picture'
        ]);
        expect(title({ src: '/a.svg', picture: 'clipped' }).classes()).toContain('title-clipped');
    });

    it.each<Partial<UiTypographySpecialTitleProps>>([{ src: '' }, { picture: 'overlay' }])(
        'is not there with %o',
        (props) => {
            collectWarnings();

            expect(title(props).attributes()).toEqual({ class: 'typography-special-title' });
        }
    );

    it.each([
        "/a'); color: red; --x: url('b.svg",
        '/a).svg',
        '/a b.svg',
        String.raw`/a\b.svg`,
        "/a\\'); color: red; x: y",
        '/a"b.svg',
        '/a\n); color: red;'
    ])('stays one address: %j', (given) => {
        const { style } = title({ src: given }).element as HTMLElement;
        const address = style.getPropertyValue(IMAGE);

        expect([...style]).toEqual([IMAGE]);
        expect(address).toMatch(/^url\('[^'\n]*'\)$/);
        // Read back by css's own rule, it is what the app gave.
        const read = address
            .slice(5, -2)
            .replaceAll(/\\([\da-f]+) /g, (_, code: string) =>
                String.fromCodePoint(Number.parseInt(code, 16))
            );
        expect(read).toBe(given);
    });
});

describe('the drawing', () => {
    it('stands after the words and gets its class', () => {
        expect(title({}, {}, { drawing }).html({ raw: true })).toBe(
            '<h3 class="typography-special-title title-with-drawing">Solstice<svg aria-hidden="true" class="special-title-drawing"></svg></h3>'
        );
    });

    it('keeps the class of a picture', () => {
        const wrapper = title({}, {}, { drawing: () => <img src="/a.svg" alt="" class="mine" /> });

        expect(wrapper.get('img').classes()).toEqual(['mine', 'special-title-drawing']);
    });

    it('leaves nothing behind when it is off', () => {
        expect(
            htmlOf(
                '<UiTypographySpecialTitle :heading-level="3">Sun<template #drawing><svg v-if="false" /></template></UiTypographySpecialTitle>'
            )
        ).toBe('<h3 class="typography-special-title">Sun</h3>');
    });
});

/** A part inside the app's own `<span>`, in a title. */
const inTitle = (
    part: UiTypographySpecialTitlePartProps,
    props: Partial<UiTypographySpecialTitleProps> = {}
): string[] => {
    const warnings = collectWarnings();
    title(
        props,
        {},
        {
            default: () => (
                <span>
                    <UiTypographySpecialTitlePart {...part}>open</UiTypographySpecialTitlePart>
                </span>
            )
        }
    );
    return warnings;
};

describe('a part', () => {
    it('has no class without options, takes a tag and what the app gives', () => {
        expect(
            htmlOf(
                '<UiTypographySpecialTitle :heading-level="3"><UiTypographySpecialTitlePart>a</UiTypographySpecialTitlePart><UiTypographySpecialTitlePart as="strong" highlight aria-hidden="true">b</UiTypographySpecialTitlePart></UiTypographySpecialTitle>'
            )
        ).toBe(
            '<h3 class="typography-special-title"><span>a</span><strong class="special-title-highlight" aria-hidden="true">b</strong></h3>'
        );
    });

    it('warns outside a title', () => {
        const warnings = collectWarnings();
        mount(UiTypographySpecialTitlePart, { props: { colored: true } });

        expect(warnings).toEqual([expect.stringContaining('belongs inside')]);
    });

    it('warns when nothing can show it', () => {
        expect(inTitle({ when: 'appear' })).toEqual([expect.stringContaining('is never seen')]);
        expect(inTitle({ when: 'appear' }, { animate: 'active' })).toEqual([]);
        expect(inTitle({ when: 'disappear' })).toEqual([]);
    });

    it('warns when its fill lies in painted letters', () => {
        const unread = [expect.stringContaining('cannot be read')];

        expect(inTitle({ highlight: true }, { letters: 'gradient' })).toEqual(unread);
        expect(inTitle({ highlight: true }, { src: '/a.svg', picture: 'clipped' })).toEqual(unread);
        expect(inTitle({ highlight: true }, { src: '/a.svg' })).toEqual([]);
        expect(inTitle({ colored: true }, { letters: 'gradient' })).toEqual([]);
    });
});

describe('treatments that cancel each other', () => {
    const picture = { src: '/a.svg' };
    const BAND = '`band` does not go with';
    const OVER = 'over a drawing or a picture only';
    const CLIPPED = 'paints the letters itself';

    it.each<[Partial<UiTypographySpecialTitleProps>, boolean, string[]]>([
        [{ picture: 'overlay' }, false, ['`picture` does nothing without `src`']],
        [picture, true, ['the picture covers the slot `drawing`']],
        [{ band: true, line: true }, false, [BAND]],
        [{ band: true }, true, [BAND]],
        [{ band: true, ...picture }, false, [BAND]],
        [{ band: true, letters: 'gradient' }, false, [BAND]],
        [{ ...picture, picture: 'clipped', letters: 'outlined' }, false, [CLIPPED]],
        [{ ...picture, picture: 'clipped', letters: 'shadow' }, false, [CLIPPED]],
        [{ ...picture, picture: 'clipped', line: true }, false, [CLIPPED]],
        [{ letters: 'gradient' }, true, [OVER]],
        [{ letters: 'depth', ...picture }, false, [OVER]],
        [{ letters: 'shadow', ...picture }, false, [OVER]],
        [{ letters: 'outlined' }, true, []],
        [{ line: true, ...picture }, false, []],
        [{ letters: 'shadow', band: true }, false, []]
    ])('%o, drawing: %s', async (props, isDrawn, texts) => {
        const warnings = await warningsOf(props, isDrawn ? { drawing } : {});

        expect(warnings).toHaveLength(texts.length);
        for (const [index, text] of texts.entries()) expect(warnings[index]).toContain(text);
    });
});
