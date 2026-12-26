/**
 * `UiAnimationTrapezoid` and `animationTrapezoidHostClass`: one empty element, and an element
 * around it that stays one. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import {
    animationTrapezoidHostClass,
    UiAnimationTrapezoid
} from '@guebbit/vue-ui/animation-trapezoid';
import { UiButton } from '@guebbit/vue-ui/button';
import { UiHighlightLine } from '@guebbit/vue-ui/highlight-line';
import { highlightRollupHostClass } from '@guebbit/vue-ui/highlight-rollup';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const HOVER = 'animation-trapezoid-animate-on-hover';

/** An app's page, compiled as a template. */
const page = (template: string) => ({
    components: { UiAnimationTrapezoid, UiButton, UiHighlightLine },
    setup: () => ({ animationTrapezoidHostClass, UiButton }),
    template
});

/** Whether the shape stands directly in the root. */
const isDirectChild = (wrapper: VueWrapper): boolean =>
    wrapper.find(':scope > .animation-trapezoid').exists();

describe('the shape', () => {
    it('is one empty element with a class', () => {
        const wrapper = mount(() => <UiAnimationTrapezoid />);

        expect(wrapper.html()).toBe('<span class="animation-trapezoid"></span>');
    });

    it('takes what the app writes, its style beside `vars`', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiAnimationTrapezoid
                id="shape"
                class="mine"
                style="z-index: 1"
                vars={{ 'transform-scale': 1.2 }}
                onClick={onClick}
            />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(wrapper.attributes()).toEqual({
            id: 'shape',
            class: 'animation-trapezoid mine',
            style: '--animation-trapezoid-transform-scale: 1.2; z-index: 1;'
        });
    });

    it.each([
        [{ animate: 'active' }, 'animate-on-active'],
        [{ active: true }, 'active'],
        [{ disabled: true }, 'disabled']
    ] as const)('with %o has the class and no warning', (props, name) => {
        const warnings = collectWarnings();
        const wrapper = mount(() => <UiAnimationTrapezoid {...props} />);

        expect(wrapper.attributes()).toEqual({ class: `animation-trapezoid ${name}` });
        expect(warnings).toEqual([]);
    });

    it('is woken up in a button as the server drew it', async () => {
        const { html, unmount } = await hydrate(
            page(
                `<UiButton :class="animationTrapezoidHostClass({ animate: 'hover' })"><UiAnimationTrapezoid />Go</UiButton>`
            )
        );

        expect(html).toContain('<span class="animation-trapezoid"></span>');
        unmount();
    });
});

describe('animationTrapezoidHostClass', () => {
    it.each([
        [{ animate: 'hover' }, HOVER],
        [{ animate: 'active' }, 'animation-trapezoid-animate-on-active'],
        [{ animate: 'always' }, 'animation-trapezoid-animate-active'],
        [{ animate: 'hover', color: 'primary' }, `${HOVER} use-primary`]
    ] as const)('%o', (options, name) => {
        expect(animationTrapezoidHostClass(options)).toBe(name);
    });

    it('stands on a tag, beside another effect', () => {
        const wrapper = mount(() => (
            <div
                class={[
                    animationTrapezoidHostClass({ animate: 'hover' }),
                    highlightRollupHostClass({ kind: 'mirror', animate: 'hover' })
                ]}
            >
                <UiAnimationTrapezoid />
            </div>
        ));

        expect(wrapper.classes()).toEqual([HOVER, 'highlight-rollup-mirror-animate-on-hover']);
        expect(isDirectChild(wrapper)).toBe(true);
    });

    it('leaves a button one button with its own name', () => {
        const wrapper = mount(
            page(
                `<UiButton animate="hover" :class="animationTrapezoidHostClass({ animate: 'hover' })"><UiAnimationTrapezoid />Send</UiButton>`
            )
        );

        expect(wrapper.element).toBeInstanceOf(HTMLButtonElement);
        expect(wrapper.classes()).toEqual(expect.arrayContaining(['button', HOVER]));
        expect(wrapper.text()).toBe('Send');
        expect(isDirectChild(wrapper)).toBe(true);
    });

    it('goes through a wrapper to the button in it', () => {
        const wrapper = mount(
            page(
                `<UiHighlightLine :as="UiButton" position="bottom" animate="hover" :class="animationTrapezoidHostClass({ animate: 'hover' })"><UiAnimationTrapezoid />Send</UiHighlightLine>`
            )
        );

        expect(wrapper.element).toBeInstanceOf(HTMLButtonElement);
        expect(wrapper.classes()).toEqual(
            expect.arrayContaining(['button', 'highlight-line', HOVER])
        );
        expect(isDirectChild(wrapper)).toBe(true);
    });

    it('with `active` answers to a pressed button', () => {
        const wrapper = mount(
            page(
                `<UiButton pressed animate="active" :class="animationTrapezoidHostClass({ animate: 'active' })"><UiAnimationTrapezoid />Bold</UiButton>`
            )
        );

        expect(wrapper.classes()).toEqual(
            expect.arrayContaining(['active', 'animation-trapezoid-animate-on-active'])
        );
    });
});
