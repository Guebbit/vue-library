/**
 * `UiButtonIconFocus`: what only script decides. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; the shared state is `use-button-state.spec.tsx`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiButtonIconFocus } from '@guebbit/vue-ui/button-icon-focus';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with the button and an icon at hand. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiButtonIconFocus, Icon: { template: '<svg class="mine" />' } },
    setup,
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('the two children', () => {
    it.each([
        [
            'both slots',
            '',
            '<template #icon><svg /></template>Send',
            'Send',
            '<svg class="button-icon"></svg>'
        ],
        [
            'the icon first',
            'icon-placement="start"',
            '<template #icon><svg /></template>Back',
            'Back',
            '<svg class="button-icon"></svg>'
        ],
        ['no slot', 'label="Send"', '', '', '']
    ])('are the label, then the icon: %s', (_, props, content, label, icon) => {
        collectWarnings();

        expect(htmlOf(`<UiButtonIconFocus ${props}>${content}</UiButtonIconFocus>`)).toMatch(
            new RegExp(`^<button [^>]+><span>${label}</span><span>${icon}</span></button>$`)
        );
    });

    it.each([
        ['an svg', '<svg />', '<svg class="button-icon"></svg>'],
        ['a picture', '<img alt="">', '<img alt="" class="button-image">'],
        ['a component', '<Icon />', '<svg class="mine button-icon"></svg>'],
        [
            'the class already there',
            '<svg class="button-icon" />',
            '<svg class="button-icon"></svg>'
        ],
        ['a text', '★', '★']
    ])('css-ui’s class goes on the icon itself: %s', (_, icon, drawn) => {
        expect(
            htmlOf(`<UiButtonIconFocus><template #icon>${icon}</template>Go</UiButtonIconFocus>`)
        ).toContain(`<span>Go</span><span>${drawn}</span>`);
    });
});

describe('the class active', () => {
    it.each([
        ['pressed', 'pressed animate="active"', true, 'true'],
        ['pressed, moving on hover', 'pressed animate="hover"', false, 'true'],
        ['not pressed', ':pressed="false" animate="active"', false, 'false'],
        ['no toggle', 'animate="active"', false, undefined]
    ])('%s', (_, props, isActive, state) => {
        const button = mount(
            page(
                `<UiButtonIconFocus ${props}><template #icon><svg /></template>Mute</UiButtonIconFocus>`
            )
        ).get('button');

        expect(button.classes('active')).toBe(isActive);
        expect(button.attributes('aria-pressed')).toBe(state);
    });

    it.each([
        ['active', true],
        ['hover', false]
    ])('on the link to the open page with animate="%s": %s', (animate, isActive) => {
        const link = mount(
            page(
                `<UiButtonIconFocus href="/x" current animate="${animate}"><template #icon><svg /></template>Home</UiButtonIconFocus>`
            )
        ).get('a');

        expect(link.attributes('aria-current')).toBe('page');
        expect(link.classes('active')).toBe(isActive);
    });
});

describe('misuse', () => {
    it.each([
        ['no icon', '', 'Send', 'the slot `icon` is empty'],
        [
            'an icon that `v-if` takes away',
            '',
            '<template #icon><svg v-if="false" /></template>Send',
            'the slot `icon` is empty'
        ],
        ['no label', '', '<template #icon><svg /></template>', 'no name for a screen reader']
    ])('%s warns once', (_, props, content, message) => {
        const warnings = collectWarnings();
        const button = `<UiButtonIconFocus ${props}>${content}</UiButtonIconFocus>`;

        mount(page(`<div>${button}${button}</div>`));

        expect(warnings).toEqual([expect.stringContaining(message)]);
    });

    it.each([
        ['a label', '', '<svg />', 'Send'],
        ['the prop `label`', 'label="Send"', '<svg />', ''],
        ['`aria-label`', 'aria-label="Send"', '<svg />', ''],
        ['a picture with a text', '', '<img alt="Send">', '']
    ])('%s is name enough', (_, props, icon, label) => {
        const warnings = collectWarnings();

        mount(
            page(
                `<UiButtonIconFocus ${props}><template #icon>${icon}</template>${label}</UiButtonIconFocus>`
            )
        );

        expect(warnings).toEqual([]);
    });

    it('an icon that goes away later warns then', async () => {
        const warnings = collectWarnings();
        const isShown = ref(true);
        mount(
            page(
                '<UiButtonIconFocus><template #icon><svg v-if="isShown" /></template>Send</UiButtonIconFocus>',
                () => ({ isShown })
            )
        );

        expect(warnings).toEqual([]);

        isShown.value = false;
        await nextTick();

        expect(warnings).toEqual([expect.stringContaining('the slot `icon` is empty')]);
    });
});

it('a disabled link does not run the app’s click', async () => {
    const onClick = vi.fn();
    const link = mount(
        page(
            '<UiButtonIconFocus href="#x" disabled @click="onClick"><template #icon><svg /></template>Go</UiButtonIconFocus>',
            () => ({ onClick })
        ),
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
        page(
            '<UiButtonIconFocus pressed><template #icon><Icon /></template>Mute</UiButtonIconFocus>'
        )
    );

    expect(html).toContain('aria-pressed="true"');
    expect(place.querySelectorAll('button > span')).toHaveLength(2);
    expect(warnings).toEqual([]);

    unmount();
});
