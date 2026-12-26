/**
 * `UiButton` and `UiButtonGroup`: what only script decides. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; the shared state is `use-button-state.spec.tsx`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, h, nextTick, ref } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';
import { UiButton, UiButtonGroup } from '@guebbit/vue-ui/button';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with both components and an icon at hand. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: {
        UiButton,
        UiButtonGroup,
        Icon: { template: '<svg class="mine" />' }
    },
    setup,
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

describe('UiButton', () => {
    it('writes css-ui’s one class and nothing else when nothing is set', () => {
        expect(htmlOf('<UiButton>Save</UiButton>')).toBe(
            '<button type="button" class="button">Save</button>'
        );
    });

    it('writes its variables on itself', () => {
        const wrapper = mount(() => (
            <UiButton vars={{ padding: '12px', 'main-color': '0 188 212' }}>Save</UiButton>
        ));

        expect(wrapper.attributes('style')).toBe(
            '--button-padding: 12px; --button-main-color: 0 188 212;'
        );
    });

    it('answers a press with the class active only where the motion waits for it', () => {
        const answering = mount(() => <UiButton animate="active" pressed />);
        const other = mount(() => <UiButton animate="hover" pressed />);
        const link = mount(() => <UiButton animate="active" href="/x" current />);

        expect(answering.classes()).toContain('active');
        expect(other.classes()).not.toContain('active');
        expect(link.classes()).toContain('active');
        expect(link.attributes('aria-current')).toBe('page');
    });

    it('sends its value in a form', () => {
        const wrapper = mount(() => <UiButton type="submit" name="action" value={0} />);

        expect(wrapper.attributes()).toMatchObject({ type: 'submit', name: 'action', value: '0' });
    });
});

describe('the icon', () => {
    it.each([
        ['an svg', '<svg />', '<svg class="button-icon"></svg>'],
        ['a picture', '<img alt="">', '<img alt="" class="button-image">'],
        ['a component', '<Icon />', '<svg class="mine button-icon"></svg>'],
        [
            'the class already there',
            '<svg class="button-icon" />',
            '<svg class="button-icon"></svg>'
        ],
        ['a text', '★', '★'],
        ['nothing, by v-if', '<svg v-if="false" />', ''],
        [
            'several, by v-for',
            '<svg v-for="n in 2" :key="n" />',
            '<svg class="button-icon"></svg><svg class="button-icon"></svg>'
        ]
    ])('%s', (_, icon, drawn) => {
        expect(htmlOf(`<UiButton><template #icon>${icon}</template>Save</UiButton>`)).toBe(
            `<button type="button" class="button">${drawn}Save</button>`
        );
    });

    it('gets the class again after an update', async () => {
        const isPicture = ref(false);
        const wrapper = mount(
            page(
                '<UiButton><template #icon><img v-if="isPicture" alt=""><svg v-else /></template></UiButton>',
                () => ({ isPicture })
            )
        );

        expect(wrapper.get('svg').classes()).toEqual(['button-icon']);

        isPicture.value = true;
        await nextTick();

        expect(wrapper.get('img').classes()).toEqual(['button-image']);
    });

    it('stands in a box in a chip, without a class of its own', () => {
        expect(htmlOf('<UiButton chip><template #icon><svg /></template>New</UiButton>')).toBe(
            '<button type="button" class="button button-chip"><span class="text-icon"><svg></svg></span>New</button>'
        );
    });

    it.each(['<svg v-if="false" />', '<!-- later -->', '{{ " " }}'])(
        'leaves the box of a chip out for %s',
        (icon) => {
            const wrapper = mount(
                page(`<UiButton chip><template #icon>${icon}</template>New</UiButton>`)
            );

            expect(wrapper.find('span').exists()).toBe(false);
        }
    );
});

describe('a button that is off', () => {
    it('keeps its label and says that it is busy while loading', () => {
        expect(htmlOf('<UiButton loading>Saving</UiButton>')).toBe(
            '<button type="button" disabled="" aria-busy="true" class="button">Saving</button>'
        );
    });

    it.each(['disabled', 'loading'] as const)(
        'answers no click as a %s link, and answers again afterwards',
        async (state) => {
            const onClick = vi.fn((event: Event) => {
                event.preventDefault();
            });
            const wrapper = mount(UiButton, {
                props: { href: '#x', [state]: true, onClick },
                slots: { default: () => h('b', 'Go') },
                attachTo: document.body
            });

            await wrapper.get('b').trigger('click');

            expect(onClick).not.toHaveBeenCalled();
            expect(wrapper.attributes('href')).toBeUndefined();
            expect(wrapper.attributes('aria-disabled')).toBe('true');

            await wrapper.setProps({ [state]: false });
            await wrapper.get('b').trigger('click');

            expect(onClick).toHaveBeenCalledOnce();
        }
    );
});

describe('misuse', () => {
    it.each([
        [
            'an icon without a name',
            '<UiButton icon-only><template #icon><svg /></template></UiButton>',
            'has no name for a screen reader'
        ],
        [
            '`value` on a link',
            '<UiButton href="/x" value="a">A</UiButton>',
            'a link has no `value`'
        ],
        [
            '`pressed` on a link',
            '<UiButton href="/x" pressed>A</UiButton>',
            'a link cannot be `pressed`'
        ],
        [
            '`href` with `to`',
            '<UiButton href="/x" to="/y">A</UiButton>',
            '`href` and `to` are both set'
        ],
        [
            '`pressed` in a group',
            '<UiButtonGroup label="G"><UiButton value="a" pressed>A</UiButton></UiButtonGroup>',
            'in a group the group decides'
        ]
    ])('%s warns once', (what, template, message) => {
        const warnings = collectWarnings();
        const router = createRouter({
            history: createMemoryHistory(),
            routes: [{ path: '/:any(.*)', component: { render: () => null } }]
        });
        const global = what.includes('`to`') ? { plugins: [router] } : {};

        mount(page(`<div>${template}${template}</div>`), { global });

        expect(warnings).toEqual([expect.stringContaining(message)]);
    });

    it('does not write a value on a link', () => {
        collectWarnings();

        expect(mount(() => <UiButton href="/x" value="a" />).attributes('value')).toBeUndefined();
    });

    it('`to` without a router warns and leads nowhere', () => {
        const warnings = collectWarnings();

        const wrapper = mount(() => <UiButton to="/x">Go</UiButton>);

        expect(wrapper.find('a').exists()).toBe(true);
        expect(wrapper.attributes('href')).toBeUndefined();
        expect(warnings).toEqual([expect.stringContaining('needs vue-router')]);
    });

    it('a colour the theme does not set warns', () => {
        const warnings = collectWarnings();
        document.head.innerHTML = '<style>:root { --primary: 1 2 3; }</style>';

        mount(() => <UiButton color="success">Go</UiButton>, { attachTo: document.body });

        expect(warnings).toEqual([expect.stringContaining('the colour "success" has no value')]);
    });
});

/** Three buttons in a group bound to `value`. */
const GROUP = `<UiButtonGroup v-model="value" label="Align" :multiple="multiple">
    <UiButton value="left">L</UiButton><UiButton value="center">C</UiButton><UiButton value="right">R</UiButton>
</UiButtonGroup>`;

/** Mounts them. `value` is what the app holds. */
const mountGroup = (start: unknown, multiple = false) => {
    const value = ref(start);
    const wrapper = mount(page(GROUP, () => ({ value, multiple })));
    const buttons = () => wrapper.findAll('button');
    return {
        value,
        wrapper,
        /** What each button says it is. */
        pressed: () => buttons().map((button) => button.attributes('aria-pressed') === 'true'),
        /** Presses one, by its place. */
        press: (index: number) => buttons()[index].trigger('click')
    };
};

describe('UiButtonGroup with one value', () => {
    it('is a named group with the buttons as its children', () => {
        const { wrapper } = mountGroup('left');

        expect(wrapper.attributes()).toEqual({
            class: 'button-group',
            role: 'group',
            'aria-label': 'Align'
        });
        expect(wrapper.findAll('.button-group > button')).toHaveLength(3);
    });

    it('moves the value to the pressed button', async () => {
        const { value, pressed, press } = mountGroup('left');

        expect(pressed()).toEqual([true, false, false]);

        await press(2);

        expect(value.value).toBe('right');
        expect(pressed()).toEqual([false, false, true]);
    });

    it('sends one event per change, none for the pressed button', async () => {
        const onUpdate = vi.fn();
        const wrapper = mount(() => (
            <UiButtonGroup label="Align" modelValue="left" onUpdate:modelValue={onUpdate}>
                <UiButton value="left">L</UiButton>
                <UiButton value="right">R</UiButton>
            </UiButtonGroup>
        ));

        await wrapper.findAll('button')[0].trigger('click');

        expect(onUpdate).not.toHaveBeenCalled();

        await wrapper.findAll('button')[1].trigger('click');

        expect(onUpdate).toHaveBeenCalledExactlyOnceWith('right');
        // The app listened and kept its value: so does the group.
        expect(wrapper.findAll('button')[0].attributes('aria-pressed')).toBe('true');
    });

    it.each([null, undefined, 'unknown'])('shows none pressed for %s', async (start) => {
        const warnings = collectWarnings();
        const { value, pressed, press } = mountGroup(start);

        expect(pressed()).toEqual([false, false, false]);

        await press(1);

        expect(value.value).toBe('center');
        expect(warnings).toEqual([]);
    });

    it('keeps the value itself without v-model', async () => {
        const wrapper = mount(
            page(
                '<UiButtonGroup label="G"><UiButton :value="1">1</UiButton><UiButton :value="2">2</UiButton></UiButtonGroup>'
            )
        );
        const second = wrapper.findAll('button')[1];

        await second.trigger('click');

        expect(second.attributes('aria-pressed')).toBe('true');
    });

    it('tells the number 1 from the text, and presses twins together', () => {
        const states = mount(
            page(
                `<UiButtonGroup label="G" :model-value="1">
                    <UiButton :value="1" /><UiButton value="1" /><UiButton :value="1" />
                </UiButtonGroup>`
            )
        )
            .findAll('button')
            .map((button) => button.attributes('aria-pressed'));

        expect(states).toEqual(['true', 'false', 'true']);
    });

    it('refuses a list, and sends one value at the next press', async () => {
        const warnings = collectWarnings();
        const { value, pressed, press } = mountGroup(['left']);

        expect(pressed()).toEqual([false, false, false]);
        expect(warnings).toEqual([expect.stringContaining('needs `multiple`')]);

        await press(0);

        expect(value.value).toBe('left');
    });

    it('does not write the value as an attribute', () => {
        expect(mountGroup('left').wrapper.find('[value]').exists()).toBe(false);
    });
});

describe('UiButtonGroup with multiple', () => {
    it('adds at the end and takes away, always in a new list', async () => {
        const start = ['right'];
        const { value, pressed, press } = mountGroup(start, true);

        await press(0);

        expect(value.value).toEqual(['right', 'left']);
        expect(pressed()).toEqual([true, false, true]);

        await press(2);

        expect(value.value).toEqual(['left']);
        expect(start).toEqual(['right']);
    });

    it('starts a list from nothing', async () => {
        const { value, press } = mountGroup(null, true);

        await press(1);

        expect(value.value).toEqual(['center']);
    });

    it('refuses a single value, and sends a list at the next press', async () => {
        const warnings = collectWarnings();
        const { value, pressed, press } = mountGroup('left', true);

        expect(pressed()).toEqual([false, false, false]);
        expect(warnings).toEqual([expect.stringContaining('the value is a list')]);

        await press(1);

        expect(value.value).toEqual(['center']);
    });
});

describe('the buttons of a group', () => {
    it('take its look, and their own wins', () => {
        const wrapper = mount(() => (
            <UiButtonGroup label="G" variant="tonal" size="sm" animate="hover">
                <UiButton value="a" />
                <UiButton value="b" variant="outlined" size="md" animate="active" />
            </UiButtonGroup>
        ));

        expect(wrapper.findAll('button').map((button) => button.classes())).toEqual([
            ['button', 'button-tonal', 'button-sm', 'animate-on-hover'],
            ['button', 'button-outlined', 'animate-on-active']
        ]);
    });

    it('are disabled by the group or by themselves', async () => {
        const isOff = ref(false);
        const wrapper = mount(() => (
            <UiButtonGroup label="G" disabled={isOff.value}>
                <UiButton value="a" disabled />
                <UiButton value="b" />
            </UiButtonGroup>
        ));
        const states = () =>
            wrapper.findAll('button').map((button) => button.attributes('disabled') !== undefined);

        expect(states()).toEqual([true, false]);

        isOff.value = true;
        await nextTick();

        expect(states()).toEqual([true, true]);
    });

    it('are plain actions without a value: their own press and pressed', async () => {
        const onClick = vi.fn();
        const onUpdate = vi.fn();
        const wrapper = mount(() => (
            <UiButtonGroup label="G" variant="tonal" onUpdate:modelValue={onUpdate}>
                <UiButton onClick={onClick}>Reset</UiButton>
                <UiButton pressed>Lock</UiButton>
            </UiButtonGroup>
        ));
        const [action, toggle] = wrapper.findAll('button');

        await action.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(onUpdate).not.toHaveBeenCalled();
        expect(action.classes()).toContain('button-tonal');
        expect(action.attributes('aria-pressed')).toBeUndefined();
        expect(toggle.attributes('aria-pressed')).toBe('true');
    });

    it('take the look as links, but are not pressed', () => {
        collectWarnings();
        const link = mount(() => (
            <UiButtonGroup label="G" variant="tonal" modelValue="a">
                <UiButton href="/a" value="a" />
            </UiButtonGroup>
        )).get('a');

        expect(link.classes()).toContain('button-tonal');
        expect(link.attributes('aria-pressed')).toBeUndefined();
    });

    it('may come and go: the value stays the app’s', async () => {
        const isShown = ref(true);
        const value = ref('b');
        const wrapper = mount(
            page(
                `<UiButtonGroup v-model="value" label="G">
                    <UiButton value="a" /><UiButton v-if="isShown" value="b" />
                </UiButtonGroup>`,
                () => ({ isShown, value })
            )
        );

        isShown.value = false;
        await nextTick();

        expect(value.value).toBe('b');

        isShown.value = true;
        await nextTick();

        expect(wrapper.findAll('button')[1].attributes('aria-pressed')).toBe('true');
    });

    it('answer the app’s own click too, after the group', async () => {
        const seen: string[] = [];
        const value = ref('a');
        const wrapper = mount(
            page(
                `<UiButtonGroup v-model="value" label="G">
                    <UiButton value="a" /><UiButton value="b" @click="note" />
                </UiButtonGroup>`,
                () => ({ value, note: () => seen.push(value.value) })
            )
        );

        await wrapper.findAll('button')[1].trigger('click');

        expect(seen).toEqual(['b']);
    });
});

describe('on the server', () => {
    it('has the right button pressed, and wakes up without a word', async () => {
        const warnings = collectWarnings();
        const root = page(GROUP, () => ({ value: ref('center'), multiple: false }));
        const html = await renderToString(createSSRApp(root));

        expect(html.match(/aria-pressed="\w+"/g)).toEqual([
            'aria-pressed="false"',
            'aria-pressed="true"',
            'aria-pressed="false"'
        ]);

        const place = document.createElement('div');
        place.innerHTML = html;
        document.body.append(place);
        // Any `[Vue warn]`, a mismatch included, fails the spec by itself: `setup.ts`.
        const app = createSSRApp(root);
        app.mount(place);
        await flushPromises();
        asStub<HTMLButtonElement>(place.querySelector('button')).click();
        await nextTick();

        expect(place.querySelector('button')?.getAttribute('aria-pressed')).toBe('true');
        expect(warnings).toEqual([]);

        app.unmount();
    });
});
