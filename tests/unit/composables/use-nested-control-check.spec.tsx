/** The check for a link or a control inside a link or a button. */
import { mount } from '@vue/test-utils';
import { createSSRApp, defineComponent, h, shallowRef, type VNodeChild } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';
import { useNestedControlCheck, useRoot } from '../../../src/composables/index';
import { collectWarnings } from '../../support/unit/warnings';

/** A card whose whole box may be a link. */
const Card = defineComponent({
    name: 'UiCard',
    props: {
        as: { type: String, default: undefined },
        href: { type: String, default: undefined },
        open: { type: Boolean, default: false }
    },
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCard', tag: 'div' });

        useNestedControlCheck('UiCard', element, root);

        return () =>
            h(root.value.tag, { ref: element, ...root.value.attrs }, [
                slots.default?.(),
                props.open && <button type="button" />
            ]);
    }
});

/** The one message. */
const MESSAGE: unknown = expect.stringContaining(
    'UiCard: a link cannot hold another link or a control'
);

describe('useNestedControlCheck', () => {
    it.each<[string, () => VNodeChild]>([
        ['button', () => <button type="button" />],
        ['link', () => <a href="/y">y</a>],
        ['input', () => <input />],
        ['select', () => <select />],
        ['textarea', () => <textarea />],
        [
            'summary, deep inside',
            () => (
                <p>
                    <details>
                        <summary />
                    </details>
                </p>
            )
        ]
    ])('warns once for a %s in a link', (_, content) => {
        const warnings = collectWarnings();

        for (let count = 0; count < 2; count += 1)
            mount(Card, { props: { href: '/x' }, slots: { default: content } });

        expect(warnings).toEqual([MESSAGE]);
    });

    it('says it in other words for a button', () => {
        const warnings = collectWarnings();

        mount(Card, { props: { as: 'button', open: true } });

        expect(warnings).toEqual([
            'UiCard: a button may not hold a link or another control. Put the two side by side.'
        ]);
    });

    it('warns when the control comes later', async () => {
        const warnings = collectWarnings();
        const wrapper = mount(Card, { props: { href: '/x' } });

        expect(warnings).toEqual([]);

        await wrapper.setProps({ open: true });

        expect(warnings).toEqual([MESSAGE]);
    });

    it('warns when the root becomes a link later', async () => {
        const warnings = collectWarnings();
        const wrapper = mount(Card, { props: { open: true } });

        expect(warnings).toEqual([]);

        await wrapper.setProps({ href: '/x' });

        expect(warnings).toEqual([MESSAGE]);
    });

    it.each<[string, string | undefined, () => VNodeChild]>([
        ['a root that is no link', undefined, () => <button type="button" />],
        ['a link with text and a picture', '/x', () => [<img src="/a.png" alt="" />, 'Text']],
        ['an anchor without an address', '/x', () => <a id="here" />],
        ['a hidden input, which nobody meets', '/x', () => <input type="hidden" />]
    ])('is silent for %s', (_, href, content) => {
        const warnings = collectWarnings();

        mount(Card, { props: { href }, slots: { default: content } });

        expect(warnings).toEqual([]);
    });

    it('is silent in production and on the server', async () => {
        const warnings = collectWarnings();
        const props = { href: '/x', open: true };

        await renderToString(createSSRApp(Card, props));
        vi.stubEnv('NODE_ENV', 'production');
        mount(Card, { props });

        expect(warnings).toEqual([]);
    });
});
