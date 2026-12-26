/**
 * `UiRevealAdvancingMoon` and `revealAdvancingMoonHostClass`: the three roots, the two poses, and
 * what it says about misuse. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import {
    animationTrapezoidHostClass,
    UiAnimationTrapezoid
} from '@guebbit/vue-ui/animation-trapezoid';
import { UiCard } from '@guebbit/vue-ui/card';
import {
    revealAdvancingMoonHostClass,
    UiRevealAdvancingMoon
} from '@guebbit/vue-ui/reveal-advancing-moon';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const image = { src: '/moon.svg', alt: 'The moon' };

const EMPTY = 'UiRevealAdvancingMoon: there is nothing to show: set `image`, or fill the slot.';

const NOT_TWO = 'UiRevealAdvancingMoon: `swap` needs exactly two elements in the slot.';

/** An app's page, compiled as a template. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiRevealAdvancingMoon },
    setup: () => ({ image, ...setup() }),
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('the root', () => {
    it.each([
        ['the picture itself', { image }, /^<img /],
        ['the box around the slot', {}, /^<div /],
        ['the box as a `span`', { as: 'span' }, /^<span /],
        ['the link', { image, href: '/moon' }, /^<a /]
    ] as const)('is %s, and gets what the app writes', (_name, props, tag) => {
        const onClick = vi.fn((event: Event) => {
            event.preventDefault();
        });
        const wrapper = mount(() => (
            <UiRevealAdvancingMoon
                {...props}
                id="moon"
                class="mine"
                style="z-index: 1"
                start={{ scale: 0.2 }}
                vars={{ duration: '0.2s' }}
                onClick={onClick}
            >
                {'image' in props ? undefined : <b>Moon</b>}
            </UiRevealAdvancingMoon>
        ));

        (wrapper.element as HTMLElement).click();

        expect(wrapper.html()).toMatch(tag);
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(wrapper.attributes()).toMatchObject({
            id: 'moon',
            class: 'reveal-advancing-moon mine',
            style: '--reveal-advancing-moon-duration: 0.2s; --reveal-advancing-moon-scale-start: 0.2; z-index: 1;'
        });
    });

    it('writes no `style` and no word of its own when nothing is set', () => {
        expect(htmlOf('<UiRevealAdvancingMoon :image="image" />')).toBe(
            '<img src="/moon.svg" alt="The moon" class="reveal-advancing-moon">'
        );
        expect(htmlOf('<UiRevealAdvancingMoon href="/moon" :image="image" />')).toBe(
            '<a href="/moon" class="reveal-advancing-moon"><img src="/moon.svg" alt="The moon"></a>'
        );
    });

    it.each([
        ['a picture', { image }],
        ['a box', { image: undefined }]
    ])('disabled as %s has the class alone', (_name, props) => {
        const wrapper = mount(() => (
            <UiRevealAdvancingMoon {...props} disabled>
                {props.image ? undefined : <b>Moon</b>}
            </UiRevealAdvancingMoon>
        ));

        expect(wrapper.classes()).toEqual(['reveal-advancing-moon', 'disabled']);
        expect(wrapper.attributes()).not.toHaveProperty('aria-disabled');
    });

    it('disabled as a link has no address, no class, and does not answer', () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiRevealAdvancingMoon image={image} href="/moon" disabled onClick={onClick} />
        ));

        wrapper.find('a').element.click();

        expect(wrapper.attributes()).toEqual({
            role: 'link',
            'aria-disabled': 'true',
            class: 'reveal-advancing-moon'
        });
        expect(onClick).not.toHaveBeenCalled();
    });

    it.each([
        ['active', 'reveal-advancing-moon animate-on-active active'],
        ['hover', 'reveal-advancing-moon animate-on-hover']
    ] as const)('of the open page with animate="%s" is "%s"', (animate, name) => {
        const wrapper = mount(() => (
            <UiRevealAdvancingMoon image={image} href="/moon" current animate={animate} />
        ));

        expect(wrapper.attributes()).toMatchObject({ 'aria-current': 'page', class: name });
    });
});

describe('the picture and the slot', () => {
    it('keeps the picture where the slot draws nothing', () => {
        const warnings = collectWarnings();

        expect(
            htmlOf(
                '<UiRevealAdvancingMoon :image="image"><!-- later --><b v-if="false" /></UiRevealAdvancingMoon>'
            )
        ).toMatch(/^<img /);
        expect(warnings).toEqual([]);
    });

    it('becomes a box when the slot fills, with the app’s id and listener', async () => {
        const warnings = collectWarnings();
        const hasWords = ref(false);
        const onClick = vi.fn();
        const wrapper = mount(
            page(
                '<UiRevealAdvancingMoon :image="image" id="moon" @click="onClick"><b v-if="hasWords">Moon</b></UiRevealAdvancingMoon>',
                () => ({ hasWords, onClick })
            )
        );
        expect(wrapper.element).toBeInstanceOf(HTMLImageElement);

        hasWords.value = true;
        await nextTick();
        await wrapper.trigger('click');

        expect(wrapper.element).toBeInstanceOf(HTMLDivElement);
        expect(wrapper.find('img').exists()).toBe(false);
        expect(wrapper.attributes()).toEqual({ id: 'moon', class: 'reveal-advancing-moon' });
        expect(onClick).toHaveBeenCalledTimes(1);
        expect(warnings).toEqual([]);
    });

    it('is an empty box with neither, and says so once', () => {
        const warnings = collectWarnings();

        expect(htmlOf('<UiRevealAdvancingMoon />')).toBe(
            '<div class="reveal-advancing-moon"></div>'
        );
        mount(page('<UiRevealAdvancingMoon><!-- later --></UiRevealAdvancingMoon>'));

        expect(warnings).toEqual([EMPTY]);
    });
});

describe('swap', () => {
    it.each([
        '<UiRevealAdvancingMoon swap><b>1</b><!-- and --><b>2</b></UiRevealAdvancingMoon>',
        '<UiRevealAdvancingMoon swap><b v-for="n in 2" :key="n">{{ n }}</b></UiRevealAdvancingMoon>',
        '<UiRevealAdvancingMoon swap><b>1</b><i v-if="false" /><b>2</b></UiRevealAdvancingMoon>'
    ])('takes two elements: %s', (template) => {
        const warnings = collectWarnings();

        mount(page(template));

        expect(warnings).toEqual([]);
    });

    it.each([
        '<UiRevealAdvancingMoon swap><b>1</b></UiRevealAdvancingMoon>',
        '<UiRevealAdvancingMoon swap><b>1</b><b>2</b><b>3</b></UiRevealAdvancingMoon>',
        '<UiRevealAdvancingMoon swap :image="image" />',
        '<UiRevealAdvancingMoon swap href="/moon" :image="image" />'
    ])('says once that there are not two: %s', (template) => {
        const warnings = collectWarnings();

        mount(page(template));
        mount(page(template));

        expect(warnings).toEqual([NOT_TWO]);
    });
});

describe('a link', () => {
    it('may not hold a button; a box may', () => {
        const warnings = collectWarnings();

        mount(page('<UiRevealAdvancingMoon><button>Go</button></UiRevealAdvancingMoon>'));
        expect(warnings).toEqual([]);

        mount(
            page('<UiRevealAdvancingMoon href="/moon"><button>Go</button></UiRevealAdvancingMoon>')
        );
        expect(warnings).toEqual([
            expect.stringContaining('a link cannot hold another link or a control')
        ]);
    });

    it('needs a name, which the `alt` of its picture gives', () => {
        const warnings = collectWarnings();

        mount(page('<UiRevealAdvancingMoon href="/moon" :image="image" />'));
        expect(warnings).toEqual([]);

        mount(page(`<UiRevealAdvancingMoon href="/moon" :image="{ ...image, alt: '' }" />`));
        expect(warnings).toEqual([expect.stringContaining('has no name for a screen reader')]);
    });
});

describe('the poses', () => {
    it('write only the keys that are set, a zero too, and go away again', async () => {
        const wrapper = mount(UiRevealAdvancingMoon, {
            props: { image, start: { scale: 0, opacity: 0 }, end: { 'slide-x': '60%' } }
        });

        expect(wrapper.attributes('style')).toBe(
            '--reveal-advancing-moon-scale-start: 0; --reveal-advancing-moon-opacity-start: 0; --reveal-advancing-moon-slide-x-end: 60%;'
        );

        await wrapper.setProps({ start: undefined, end: undefined });

        expect(wrapper.attributes('style') ?? '').toBe('');
    });
});

it.each([
    '<UiRevealAdvancingMoon :image="image" />',
    '<UiRevealAdvancingMoon href="/moon" :image="image" :start="{ scale: 0.2 }" />',
    '<UiRevealAdvancingMoon swap><b>1</b><b>2</b></UiRevealAdvancingMoon>'
])('is woken up as the server drew it: %s', async (template) => {
    const { html, unmount } = await hydrate(page(template));

    expect(html).toContain('reveal-advancing-moon');
    unmount();
});

describe('revealAdvancingMoonHostClass', () => {
    it.each([
        ['hover', 'reveal-advancing-moon-animate-on-hover'],
        ['active', 'reveal-advancing-moon-animate-on-active'],
        ['always', 'reveal-advancing-moon-animate-active']
    ] as const)('%s', (animate, name) => {
        expect(revealAdvancingMoonHostClass({ animate })).toBe(name);
    });

    it('stands on a tag beside another effect, and on a card', () => {
        const hover = 'reveal-advancing-moon-animate-on-hover';
        const box = mount(() => (
            <div
                class={[
                    revealAdvancingMoonHostClass({ animate: 'hover' }),
                    animationTrapezoidHostClass({ animate: 'hover' })
                ]}
            >
                <UiAnimationTrapezoid />
                <UiRevealAdvancingMoon image={image} />
            </div>
        ));
        const card = mount(() => (
            <UiCard title="Night" class={revealAdvancingMoonHostClass({ animate: 'hover' })}>
                <UiRevealAdvancingMoon image={image} />
            </UiCard>
        ));

        expect(box.classes()).toEqual([hover, 'animation-trapezoid-animate-on-hover']);
        expect(card.classes()).toEqual(['card', hover]);
    });
});
