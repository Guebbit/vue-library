/**
 * `UiRevealSlashContainer` and `revealSlashContainerHostClass`: one empty slab, in a container of
 * the app that stays one element. That the markup equals css-ui's is `tests/contract/markup.spec.ts`.
 */
import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import { animationTrapezoidHostClass } from '@guebbit/vue-ui/animation-trapezoid';
import { UiCard } from '@guebbit/vue-ui/card';
import {
    revealSlashContainerHostClass,
    UiRevealSlashContainer
} from '@guebbit/vue-ui/reveal-slash-container';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

const HOVER = 'reveal-slash-container-animate-on-hover';

describe('the slab', () => {
    it('is one empty element with a class', () => {
        const wrapper = mount(() => <UiRevealSlashContainer />);

        expect(wrapper.html()).toBe('<div class="reveal-slash-container"></div>');
    });

    it('takes what the app writes, its style beside `vars`', async () => {
        const onClick = vi.fn();
        const wrapper = mount(() => (
            <UiRevealSlashContainer
                id="slab"
                class="mine"
                style="z-index: 1"
                vars={{ size: '40%' }}
                onClick={onClick}
            />
        ));

        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(wrapper.attributes()).toEqual({
            id: 'slab',
            class: 'reveal-slash-container mine',
            style: '--reveal-slash-container-size: 40%; z-index: 1;'
        });
    });

    it.each([
        [{ side: 'left' }, ''],
        [{ side: 'right' }, ' shape-slash-inverted'],
        [{ animate: 'active' }, ' animate-on-active'],
        [{ active: true }, ' active'],
        [{ disabled: true }, ' disabled']
    ] as const)('with %o has the class "%s" and no warning', (props, added) => {
        const warnings = collectWarnings();
        const wrapper = mount(() => <UiRevealSlashContainer {...props} />);

        expect(wrapper.attributes()).toEqual({ class: `reveal-slash-container${added}` });
        expect(warnings).toEqual([]);
    });
});

describe('revealSlashContainerHostClass', () => {
    it.each([
        [{ animate: 'hover' }, HOVER],
        [{ animate: 'active' }, 'reveal-slash-container-animate-on-active'],
        [{ animate: 'always' }, 'reveal-slash-container-animate-active'],
        [{ animate: 'hover', color: 'primary' }, `${HOVER} use-primary`]
    ] as const)('%o', (options, name) => {
        expect(revealSlashContainerHostClass(options)).toBe(name);
    });

    it('stands on a link with two slabs, beside another effect, and is woken up as drawn', async () => {
        const { place, unmount } = await hydrate(() => (
            <a
                href="/story"
                class={[
                    revealSlashContainerHostClass({ animate: 'hover' }),
                    animationTrapezoidHostClass({ animate: 'hover' })
                ]}
            >
                <UiRevealSlashContainer />
                <UiRevealSlashContainer side="right" />
                Read the story
            </a>
        ));
        const link = place.querySelector('a');

        expect(link?.className).toBe(`${HOVER} animation-trapezoid-animate-on-hover`);
        expect(link?.querySelectorAll(':scope > .reveal-slash-container')).toHaveLength(2);
        expect(link?.textContent.trim()).toBe('Read the story');
        unmount();
    });

    it('leaves a card one card, with the slab directly in it', () => {
        const wrapper = mount(() => (
            <UiCard
                title="Dunes"
                class={revealSlashContainerHostClass({ animate: 'hover' })}
                v-slots={{ root: () => <UiRevealSlashContainer /> }}
            />
        ));

        expect(wrapper.classes()).toEqual(['card', HOVER]);
        expect(wrapper.find(':scope > .reveal-slash-container').exists()).toBe(true);
    });
});
