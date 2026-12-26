/**
 * `UiCardGlow`: where each prop and slot is drawn, and its states as a block and as a link. That the
 * markup equals css-ui's is `tests/contract/markup.spec.ts`; that the light stops is
 * `tests/browser/keyboard/card-glow.spec.ts`.
 */
import { mount, type VueWrapper } from '@vue/test-utils';
import type { Component } from 'vue';
import { describe, expect, it, vi } from 'vitest';
import { UiCardGlow, type UiCardGlowProps } from '@guebbit/vue-ui/card-glow';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** A card with a title. */
const card = (props: UiCardGlowProps = {}, attrs: Record<string, unknown> = {}): VueWrapper =>
    mount(UiCardGlow, { props: { title: 'Maps', ...props }, attrs });

/** An app's page, compiled as a template. */
const page = (template: string): Component => ({
    components: { UiCardGlow, Icon: { template: '<svg class="mine" />' } },
    template
});

/** Its html without Vue's comments. */
const htmlOf = (template: string): string =>
    mount(page(template))
        .html({ raw: true })
        .replaceAll(/<!--.*?-->/g, '');

const PICTURE = `{ src: '/a.svg', alt: '' }`;

describe('what it draws', () => {
    it('is a bare card with nothing set', () => {
        expect(htmlOf('<UiCardGlow />')).toBe('<div class="card-glow"></div>');
    });

    it('draws overline, title and subtitle in the content', () => {
        expect(
            htmlOf('<UiCardGlow overline="New" title="Maps" subtitle="In March">T</UiCardGlow>')
        ).toBe(
            '<div class="card-glow"><div class="card-content"><span class="card-tag">New</span><h3 class="card-title">Maps</h3><p class="card-subtitle">In March</p>T</div></div>'
        );
    });

    it.each(['overline', 'title', 'subtitle'])(
        'takes the slot `%s` over the prop, and the prop when the slot is empty',
        (name) => {
            const slot = `<UiCardGlow ${name}="Prop"><template #${name}><b v-if="ON">Slot</b></template></UiCardGlow>`;

            expect(htmlOf(slot.replace('ON', 'true'))).toContain('"><b>Slot</b></');
            expect(htmlOf(slot.replace('ON', 'true'))).not.toContain('Prop');
            expect(htmlOf(slot.replace('ON', 'false'))).toContain('">Prop</');
        }
    );

    it('takes the slot `media` over `image`, with the class on its own element', () => {
        expect(
            htmlOf(
                `<UiCardGlow :image="${PICTURE}"><template #media><video class="film" /></template></UiCardGlow>`
            )
        ).toBe('<div class="card-glow"><video class="film card-media"></video></div>');
        expect(htmlOf(`<UiCardGlow :image="${PICTURE}" />`)).toBe(
            '<div class="card-glow"><img src="/a.svg" alt="" class="card-media"></div>'
        );
    });

    it('moves the overline beside the icon, and back when the icon goes', () => {
        const slot = `<UiCardGlow overline="Beta"><template #icon><Icon v-if="ON" /></template></UiCardGlow>`;

        expect(htmlOf(slot.replace('ON', 'true'))).toBe(
            '<div class="card-glow"><div class="card-header"><svg class="mine card-icon"></svg><span class="card-tag">Beta</span></div></div>'
        );
        expect(htmlOf(slot.replace('ON', 'false'))).toBe(
            '<div class="card-glow"><div class="card-content"><span class="card-tag">Beta</span></div></div>'
        );
    });

    it('gives the whole header row to the slot `header`', () => {
        expect(
            htmlOf(
                '<UiCardGlow overline="Beta"><template #header>Row</template><template #icon><Icon /></template></UiCardGlow>'
            )
        ).toBe(
            '<div class="card-glow"><div class="card-header">Row</div><div class="card-content"><span class="card-tag">Beta</span></div></div>'
        );
    });

    it('draws no box for a slot that draws nothing', () => {
        expect(
            htmlOf(
                '<UiCardGlow><i v-if="false" /><template #header><i v-if="false" /></template><template #footer><i v-if="false" /></template></UiCardGlow>'
            )
        ).toBe('<div class="card-glow"></div>');
    });

    it('keeps the text of the app when a header comes and the footer goes', async () => {
        const wrapper = mount(
            {
                components: { UiCardGlow },
                props: { on: Boolean },
                template:
                    '<UiCardGlow><input><template #header><b v-if="on">H</b></template><template #footer><b v-if="!on">F</b></template></UiCardGlow>'
            },
            { props: { on: false } }
        );
        const { element } = wrapper.get('input');

        await wrapper.setProps({ on: true });

        expect(wrapper.find('.card-header').exists()).toBe(true);
        expect(wrapper.get('input').element).toBe(element);
    });
});

describe('its states', () => {
    it('writes `glow` and `paused` as classes, and `edge` as none', () => {
        expect(card({ glow: 'edge' }).classes()).toEqual(['card-glow']);
        expect(card({ glow: 'backlit', paused: true, elevation: 'flat' }).classes()).toEqual([
            'card-glow',
            'card-glow-backlit',
            'card-glow-still',
            'card-flat'
        ]);
    });

    it('is disabled by a class as a block, by ARIA as a link', async () => {
        const block = card({ disabled: true });
        expect(block.classes()).toContain('disabled');
        expect(block.attributes('aria-disabled')).toBeUndefined();

        const click = vi.fn();
        const link = card({ disabled: true, href: '/x' }, { onClick: click });
        expect(link.attributes()).toMatchObject({ role: 'link', 'aria-disabled': 'true' });
        expect(link.attributes('href')).toBeUndefined();
        expect(link.classes()).not.toContain('disabled');
        await link.trigger('click');
        expect(click).not.toHaveBeenCalled();
    });

    it('answers to `current` with `animate="active"` alone', () => {
        const open = card({ href: '/x', current: true, animate: 'active' });
        expect(open.attributes('aria-current')).toBe('page');
        expect(open.classes()).toContain('active');

        const hover = card({ href: '/x', current: true, animate: 'hover' });
        expect(hover.attributes('aria-current')).toBe('page');
        expect(hover.classes()).not.toContain('active');
    });

    it('writes no ARIA for `active`', () => {
        expect(card({ active: true }).attributes()).toEqual({ class: 'card-glow active' });
    });

    it('takes the tag in `as`, but not as a link', () => {
        expect(card({ as: 'article' }).html()).toMatch(/^<article/);
        expect(card({ as: 'article', href: '/x' }).html()).toMatch(/^<a /);
    });

    it('warns about a button inside a link, not inside a block', () => {
        const inside = '<template #footer><button type="button">Go</button></template>';
        const warnings = collectWarnings();
        mount(page(`<UiCardGlow title="Maps">${inside}</UiCardGlow>`));
        expect(warnings).toEqual([]);

        mount(page(`<UiCardGlow title="Maps" href="/x">${inside}</UiCardGlow>`));
        expect(warnings).toEqual([expect.stringContaining('UiCardGlow')]);
    });

    it('wakes up without a mismatch', async () => {
        const { html, unmount } = await hydrate({
            render: () => (
                <UiCardGlow
                    href="/x"
                    title="Maps"
                    overline="New"
                    animate="hover"
                    vars={{ lap: '2s' }}
                    style="width: 9em"
                    v-slots={{ icon: () => <svg />, default: () => <p>Text</p> }}
                />
            )
        });

        expect(html).toContain('style="--card-glow-lap:2s;width:9em;"');
        unmount();
    });
});
