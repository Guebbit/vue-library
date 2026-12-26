/**
 * `UiButtonParallelogram`: what only script decides. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; the shared state is `use-button-state.spec.tsx`.
 */
import { mount } from '@vue/test-utils';
import { type Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiButtonParallelogram } from '@guebbit/vue-ui/button-parallelogram';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with the button at hand. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: { UiButtonParallelogram },
    setup,
    template
});

/** One button with these props, mounted. */
const button = (props: string) =>
    mount(page(`<UiButtonParallelogram ${props}>Go</UiButtonParallelogram>`));

it('writes css-ui’s one class and nothing else when nothing is set', () => {
    expect(button('').html({ raw: true })).toMatch(
        /^<button type="button" class="button-parallelogram">(?:<!--.*?-->)*Go(?:<!--.*?-->)*<\/button>$/
    );
});

it('puts its variables and what the app writes on the root', () => {
    const wrapper = button(
        `:vars="{ tilt: '30deg' }" style="font-size: 2em" class="mine" id="go" label="Go now"`
    );

    expect(wrapper.attributes('style')).toBe('--button-parallelogram-tilt: 30deg; font-size: 2em;');
    expect(wrapper.classes()).toEqual(['button-parallelogram', 'mine']);
    expect(wrapper.attributes()).toMatchObject({ id: 'go', 'aria-label': 'Go now' });
});

describe('the class active', () => {
    it.each([
        ['pressed animate="active"', true, 'true'],
        ['pressed ends="active"', true, 'true'],
        ['pressed animate="hover" ends="hover"', false, 'true'],
        [':pressed="false" animate="active"', false, 'false'],
        ['active', true, undefined],
        ['animate="active"', false, undefined]
    ])('%s: %s', (props, isActive, state) => {
        const wrapper = button(props);

        expect(wrapper.classes('active')).toBe(isActive);
        expect(wrapper.attributes('aria-pressed')).toBe(state);
    });

    it.each([
        ['animate="active"', true],
        ['ends="active"', true],
        ['ends="hover"', false]
    ])('on the link to the open page with %s: %s', (props, isActive) => {
        const link = button(`href="/x" current ${props}`);

        expect(link.attributes('aria-current')).toBe('page');
        expect(link.classes('active')).toBe(isActive);
    });
});

it('a link cannot be pressed, and says so once', () => {
    const warnings = collectWarnings();

    button('href="/x" pressed');

    expect(button('href="/x" pressed').attributes('aria-pressed')).toBeUndefined();
    expect(warnings).toEqual([expect.stringContaining('a link cannot be `pressed`')]);
});

it('a disabled link does not run the app’s click', async () => {
    const onClick = vi.fn();
    const link = mount(
        page(
            '<UiButtonParallelogram href="#x" disabled @click="onClick">Go</UiButtonParallelogram>',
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
    const { html, unmount } = await hydrate(
        page('<UiButtonParallelogram ends="active" pressed>Go</UiButtonParallelogram>')
    );

    expect(html).toContain('class="button-parallelogram focus-on-active active"');
    expect(warnings).toEqual([]);

    unmount();
});
