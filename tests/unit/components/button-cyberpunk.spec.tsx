/**
 * `UiButtonCyberpunk`: what only script decides, its name first. That the markup equals css-ui's is
 * `tests/contract/markup.spec.ts`; the shared state is `use-button-state.spec.tsx`.
 */
import { mount } from '@vue/test-utils';
import { type Component, nextTick, ref } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiButtonCyberpunk } from '@guebbit/vue-ui/button-cyberpunk';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with the button, a word and an icon at hand. */
const page = (template: string, setup: () => object = () => ({})): Component => ({
    components: {
        UiButtonCyberpunk,
        Word: { template: 'city' },
        Icon: { template: '<svg />' }
    },
    setup,
    template
});

/** One button with a second word, mounted. */
const flickering = (content: string, props = '', animate = 'hover') =>
    mount(
        page(
            `<UiButtonCyberpunk flicker-text="no signal" animate="${animate}" ${props}>${content}</UiButtonCyberpunk>`,
            () => ({ city: 'city', isShown: false })
        )
    );

/** The warning about a name nobody knows. */
const NAME_UNKNOWN = expect.stringContaining('the text of the slot is not known here') as string;

describe('the name beside a second word', () => {
    it.each([
        ['a text', 'Enter city'],
        ['a text over two lines', 'Enter\n        city'],
        ['a value', 'Enter {{ city }}'],
        ['an element', 'Enter <b>city</b>'],
        ['elements in elements', '<i>Enter <b>ci<u>ty</u></b></i>'],
        ['a line break', 'Enter<br>city'],
        ['a picture with a text', 'Enter<img alt="city">'],
        ['a picture without one', '<img alt="">Enter city'],
        ['`v-if` that is false', 'Enter city<b v-if="isShown"> now</b>'],
        ['`v-for`', 'Enter <b v-for="part in [\'ci\', \'ty\']" :key="part">{{ part }}</b>'],
        ['a hidden icon', '<Icon aria-hidden="true" />Enter city']
    ])('is the label’s text: %s', (_, content) => {
        const warnings = collectWarnings();
        const button = flickering(content);

        expect(button.attributes('aria-label')).toBe('Enter city');
        expect(button.attributes('data-flicker-text')).toBe('no signal');
        expect(warnings).toEqual([]);
    });

    it.each([
        ['a component', 'Enter <Word />'],
        ['`v-html`', '<b v-html="city" />'],
        ['`v-text`', '<b v-text="city" />'],
        ['an element with its own name', '<i aria-label="Enter" /> city']
    ])('is not guessed, and warns once: %s', (_, content) => {
        const warnings = collectWarnings();

        expect(flickering(content).attributes('aria-label')).toBeUndefined();
        expect(flickering(content, 'label=" "').attributes('aria-label')).toBeUndefined();
        expect(warnings).toEqual([NAME_UNKNOWN]);
    });

    it('is missing with nothing inside, which is another warning too', () => {
        const warnings = collectWarnings();

        expect(flickering('').attributes('aria-label')).toBeUndefined();
        expect(warnings).toEqual([expect.stringContaining('has no name'), NAME_UNKNOWN]);
    });

    it.each([
        ['label="Enter the city"', 'aria-label', 'Enter the city'],
        ['aria-label="Enter the city"', 'aria-label', 'Enter the city'],
        ['aria-labelledby="title"', 'aria-labelledby', 'title']
    ])('is the app’s own with %s', (props, attribute, value) => {
        const warnings = collectWarnings();
        const button = flickering('<Word />', props);

        expect(button.attributes(attribute)).toBe(value);
        expect(Object.keys(button.attributes()).filter((name) => name.startsWith('aria-'))).toEqual(
            [attribute]
        );
        expect(warnings).toEqual([]);
    });

    it('follows the text in the same update', async () => {
        const city = ref('city');
        const button = mount(
            page(
                '<UiButtonCyberpunk flicker-text="no signal">Enter {{ city }}</UiButtonCyberpunk>',
                () => ({ city })
            )
        );

        city.value = 'town';
        await nextTick();

        expect(button.text()).toBe('Enter town');
        expect(button.attributes('aria-label')).toBe('Enter town');
    });

    it.each(['', 'flicker-text=""', 'flicker-text=" "'])(
        'is left alone without a second word: %s',
        (props) => {
            const warnings = collectWarnings();
            const button = mount(
                page(`<UiButtonCyberpunk ${props}><Word /></UiButtonCyberpunk>`)
            ).get('button');

            expect(button.attributes()).toEqual({ type: 'button', class: 'button-cyberpunk' });
            expect(warnings).toEqual([]);
        }
    );
});

describe('the class active', () => {
    it.each([
        ['pressed', 'active', true, 'true'],
        ['pressed', 'hover', false, 'true'],
        [':pressed="false"', 'active', false, 'false'],
        ['', 'active', false, undefined]
    ])('%s animate="%s": %s', (props, animate, isActive, state) => {
        const button = flickering('Alarm', props, animate);

        expect(button.classes('active')).toBe(isActive);
        expect(button.attributes('aria-pressed')).toBe(state);
    });

    it.each([
        ['active', true],
        ['hover', false]
    ])('on the link to the open page with animate="%s": %s', (animate, isActive) => {
        const link = flickering('Home', 'href="/x" current', animate);

        expect(link.attributes('aria-current')).toBe('page');
        expect(link.classes('active')).toBe(isActive);
    });
});

it('a disabled link does not run the app’s click', async () => {
    const onClick = vi.fn();
    const link = mount(
        page(
            '<UiButtonCyberpunk href="#x" disabled @click="onClick">Go</UiButtonCyberpunk>',
            () => ({ onClick })
        ),
        { attachTo: document.body }
    ).get('a');

    await link.trigger('click');

    expect(onClick).not.toHaveBeenCalled();
    expect(link.attributes('href')).toBeUndefined();
    expect(link.attributes('aria-disabled')).toBe('true');
});

it('comes from the server with its name, and wakes up without a word', async () => {
    const warnings = collectWarnings();
    const { html, place, unmount } = await hydrate(
        page(
            '<UiButtonCyberpunk flicker-text="no signal" animate="hover" pressed>Enter <b>city</b></UiButtonCyberpunk>'
        )
    );

    expect(html).toContain('aria-label="Enter city"');
    expect(place.querySelector('button')?.getAttribute('aria-label')).toBe('Enter city');
    expect(warnings).toEqual([]);

    unmount();
});
