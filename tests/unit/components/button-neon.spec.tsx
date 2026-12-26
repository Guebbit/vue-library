/**
 * `UiButtonNeon`: what only script decides. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; the shared state is `use-button-state.spec.tsx`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiButtonNeon } from '@guebbit/vue-ui/button-neon';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with the button and an icon at hand. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiButtonNeon, Icon: { template: '<svg class="mine" />' } },
    setup,
    template
});

/** css-ui's four lines, as html. */
const LINES = '<span></span>'.repeat(4);

/** What stands inside the button after the four lines, without Vue's comments. */
const contentOf = (root: { html: (options: { raw: boolean }) => string }): string => {
    const html = root.html({ raw: true }).replaceAll(/<!--.*?-->/g, '');
    const inside = html.replace(/^<[^>]+>/, '').replace(/<\/\w+>$/, '');
    expect(inside.startsWith(LINES)).toBe(true);
    return inside.slice(LINES.length);
};

describe('the four lines', () => {
    it.each([
        ['nothing', '', ''],
        ['a text', 'Go', 'Go'],
        ['an svg', '<template #icon><svg /></template>Go', '<svg class="button-icon"></svg>Go'],
        [
            'a picture',
            '<template #icon><img alt=""></template>Go',
            '<img alt="" class="button-image">Go'
        ],
        [
            'an icon component',
            '<template #icon><Icon /></template>Go',
            '<svg class="mine button-icon"></svg>Go'
        ]
    ])('come first, then %s', (_, content, drawn) => {
        expect(contentOf(mount(page(`<UiButtonNeon>${content}</UiButtonNeon>`)))).toBe(drawn);
    });

    it('stay first when content comes and goes, and when it becomes a link', async () => {
        const isShown = ref(false);
        const href = ref<string | undefined>();
        const wrapper = mount(
            page(
                `<UiButtonNeon :href="href">
                    <template #icon><svg v-if="isShown" /></template>
                    <template #default><b v-if="isShown">New</b>Go</template>
                </UiButtonNeon>`,
                () => ({ isShown, href })
            )
        );

        expect(contentOf(wrapper)).toBe('Go');

        isShown.value = true;
        await nextTick();

        expect(contentOf(wrapper)).toBe('<svg class="button-icon"></svg><b>New</b>Go');

        href.value = '/x';
        await nextTick();

        expect(wrapper.find('a').exists()).toBe(true);
        expect(contentOf(wrapper)).toBe('<svg class="button-icon"></svg><b>New</b>Go');

        isShown.value = false;
        await nextTick();

        expect(contentOf(wrapper)).toBe('Go');
    });
});

describe('the class active', () => {
    it.each([
        ['pressed animate="active"', true, 'true'],
        ['pressed animate="hover"', false, 'true'],
        [':pressed="false" animate="active"', false, 'false'],
        ['animate="active"', false, undefined]
    ])('%s: %s', (props, isActive, state) => {
        const wrapper = mount(page(`<UiButtonNeon calm ${props}>Sign</UiButtonNeon>`));

        expect(wrapper.classes('active')).toBe(isActive);
        expect(wrapper.attributes('aria-pressed')).toBe(state);
    });

    it.each([
        ['active', true],
        ['hover', false]
    ])('on the link to the open page with animate="%s": %s', (animate, isActive) => {
        const link = mount(
            page(`<UiButtonNeon href="/x" current animate="${animate}">Home</UiButtonNeon>`)
        );

        expect(link.attributes('aria-current')).toBe('page');
        expect(link.classes('active')).toBe(isActive);
    });
});

describe('misuse', () => {
    it.each([
        ['a span in the label', '', '<span>Go</span>', 'takes a `<span>` directly in the button'],
        [
            'a span as the icon',
            '',
            '<template #icon><span class="font" /></template>Go',
            'takes a `<span>` directly in the button'
        ],
        ['`glow` without `animate`', 'glow', 'Go', '`glow` never shows without `animate`'],
        [
            'an icon without a name',
            'icon-only',
            '<template #icon><svg /></template>',
            'has no name for a screen reader'
        ]
    ])('%s warns once', (_, props, content, message) => {
        const warnings = collectWarnings();
        const one = `<UiButtonNeon ${props}>${content}</UiButtonNeon>`;

        mount(page(`<div>${one}${one}</div>`));

        expect(warnings).toEqual([expect.stringContaining(message)]);
    });

    it.each([
        ['', '<b>Go</b> <i><span>on</span></i>'],
        ['glow animate="hover"', 'Go'],
        ['icon-only label="Star"', '<template #icon><svg /></template>']
    ])('%s with %s is right', (props, content) => {
        const warnings = collectWarnings();

        mount(page(`<UiButtonNeon ${props}>${content}</UiButtonNeon>`));

        expect(warnings).toEqual([]);
    });

    it('a span that comes with an update warns then', async () => {
        const warnings = collectWarnings();
        const isShown = ref(false);
        mount(
            page('<UiButtonNeon>Go<span v-if="isShown">on</span></UiButtonNeon>', () => ({
                isShown
            }))
        );

        expect(warnings).toEqual([]);

        isShown.value = true;
        await nextTick();

        expect(warnings).toEqual([expect.stringContaining('takes a `<span>` directly')]);
    });
});

it('a disabled link does not run the app’s click', async () => {
    const onClick = vi.fn();
    const link = mount(
        page('<UiButtonNeon href="#x" disabled @click="onClick">Go</UiButtonNeon>', () => ({
            onClick
        })),
        { attachTo: document.body }
    ).get('a');

    await link.trigger('click');

    expect(onClick).not.toHaveBeenCalled();
    expect(link.attributes('href')).toBeUndefined();
    expect(link.attributes('aria-disabled')).toBe('true');
});

it('comes from the server as it is, and wakes up without a word', async () => {
    const warnings = collectWarnings();
    const { html, place, unmount } = await hydrate(
        page('<UiButtonNeon calm pressed><template #icon><Icon /></template>Sign</UiButtonNeon>')
    );

    expect(html).toContain('aria-pressed="true"');
    expect(place.querySelectorAll('button > span')).toHaveLength(4);
    expect(warnings).toEqual([]);

    unmount();
});
