/**
 * `UiText`: its three roots, the icon's box, and what `disabled` and `current` do on each root. That
 * the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiText } from '@guebbit/vue-ui/text';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: {
        UiText,
        Counter: {
            data: () => ({ count: 0 }),
            template: '<button @click="count++">{{ count }}</button>'
        }
    },
    setup,
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('the root', () => {
    it.each([
        ['nothing', '', '<span class="text">Label</span>'],
        ['as="button"', 'as="button"', '<button type="button" class="text">Label</button>'],
        ['a link', 'href="#x"', '<a href="#x" class="text">Label</a>'],
        [
            'a link with a name of its own',
            'href="#x" label="To x"',
            '<a href="#x" aria-label="To x" class="text">Label</a>'
        ]
    ])('for %s', (_, attributes, html) => {
        const warnings = collectWarnings();

        expect(htmlOf(`<UiText ${attributes}>Label</UiText>`)).toBe(html);
        expect(warnings).toEqual([]);
    });

    it('is a link before `as`, and says so', () => {
        const warnings = collectWarnings();

        expect(htmlOf('<UiText as="button" href="#x">Label</UiText>')).toBe(
            '<a href="#x" class="text">Label</a>'
        );
        expect(warnings).toEqual([
            'UiText: `as="button"` does nothing with `href` or `to`: it is a link. Give only one.'
        ]);
    });

    it.each([
        ['as="button"', '<svg />', 'a button without words has no name'],
        ['href="#x"', '<svg />', 'a link without words has no name'],
        ['href="#x"', 'Go <button>now</button>', 'a link cannot hold another link'],
        ['as="button"', 'Go <a href="#y">there</a>', 'a button may not hold a link'],
        ['label="Go"', 'Label', '`label` is written on a link or a button only']
    ])('%s with %s inside warns', (attributes, inside, message) => {
        const warnings = collectWarnings();

        mount(page(`<UiText ${attributes}>${inside}</UiText>`));

        expect(warnings).toEqual([expect.stringContaining(message)]);
    });

    it('takes what the app writes, beside its own', () => {
        const wrapper = mount(
            page(
                `<UiText id="t" class="mine" style="top: 1px" :vars="{ gap: '1em' }">Label</UiText>`
            )
        );

        expect(wrapper.attributes()).toEqual({
            id: 't',
            class: 'text mine',
            style: '--text-gap: 1em; top: 1px;'
        });
    });

    it('sends a form when the app says so', () => {
        expect(htmlOf('<UiText as="button" type="submit">Send</UiText>')).toContain(
            'type="submit"'
        );
    });
});

describe('the icon', () => {
    const icon = '<template #icon><i /></template>';

    it.each([
        ['before the label', '', '<span class="text-icon"><i></i></span>Label'],
        [
            'after it, with `end`',
            'icon-placement="end"',
            'Label<span class="text-icon"><i></i></span>'
        ]
    ])('stands %s', (_, attributes, inner) => {
        expect(htmlOf(`<UiText ${attributes}>${icon}Label</UiText>`)).toBe(
            `<span class="text">${inner}</span>`
        );
    });

    it.each(['<i v-if="false" />', '<!-- later -->', '{{ " " }}'])(
        'has no box when the slot holds %s',
        (content) => {
            expect(htmlOf(`<UiText><template #icon>${content}</template>Label</UiText>`)).toBe(
                '<span class="text">Label</span>'
            );
        }
    );

    it('comes and goes without touching the label', async () => {
        const hasIcon = ref(false);
        const wrapper = mount(
            page(
                '<UiText><template #icon><i v-if="hasIcon" /></template><Counter /></UiText>',
                () => ({
                    hasIcon
                })
            )
        );
        await wrapper.get('button').trigger('click');

        hasIcon.value = true;
        await nextTick();

        expect(wrapper.find('.text-icon').exists()).toBe(true);
        expect(wrapper.get('button').text()).toBe('1');

        hasIcon.value = false;
        await nextTick();

        expect(wrapper.find('.text-icon').exists()).toBe(false);
        expect(wrapper.get('button').text()).toBe('1');
    });
});

describe('disabled', () => {
    it.each([
        ['a text has the class alone', '', '<span class="text disabled">Label</span>'],
        [
            'a button has the attribute alone',
            'as="button"',
            '<button type="button" disabled="" class="text">Label</button>'
        ],
        [
            'a link has the class, and no address',
            'href="#x"',
            '<a role="link" aria-disabled="true" class="text disabled">Label</a>'
        ]
    ])('%s', (_, attributes, html) => {
        expect(htmlOf(`<UiText disabled ${attributes}>Label</UiText>`)).toBe(html);
    });

    it('keeps a click on a link from the app, until it is enabled again', async () => {
        const onClick = vi.fn((event: Event) => {
            event.preventDefault();
        });
        const wrapper = mount(UiText, { props: { href: '#x', disabled: true, onClick } });

        await wrapper.trigger('click');
        expect(onClick).not.toHaveBeenCalled();

        await wrapper.setProps({ disabled: false });
        await wrapper.trigger('click');
        expect(onClick).toHaveBeenCalledOnce();
    });
});

describe('current and active', () => {
    it('engages the icon of the open page only where the motion waits for it', async () => {
        const wrapper = mount(UiText, {
            props: { href: '#x', current: true, animate: 'active' }
        });
        expect(wrapper.classes()).toContain('active');
        expect(wrapper.attributes('aria-current')).toBe('page');

        await wrapper.setProps({ animate: 'hover' });
        expect(wrapper.classes()).not.toContain('active');
        expect(wrapper.attributes('aria-current')).toBe('page');

        await wrapper.setProps({ animate: undefined });
        expect(wrapper.classes()).toEqual(['text']);

        await wrapper.setProps({ animate: 'active', current: undefined });
        expect(wrapper.classes()).not.toContain('active');
        expect(wrapper.attributes('aria-current')).toBeUndefined();
    });

    it('says nothing to a screen reader with `active` alone', () => {
        expect(htmlOf('<UiText active>Label</UiText>')).toBe(
            '<span class="text active">Label</span>'
        );
    });
});

it('wakes up as the server wrote it', async () => {
    const { html, place, unmount } = await hydrate(
        page('<UiText href="#x"><template #icon><i /></template>Label</UiText>')
    );

    expect(html.replaceAll(/<!--.*?-->/g, '')).toContain('<span class="text-icon"><i></i></span>');
    expect(place.querySelector('a')?.textContent).toBe('Label');
    unmount();
});
