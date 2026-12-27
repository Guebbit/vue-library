/**
 * Two apps on one page, each with its own `app.config.idPrefix`, as `docs/guide/server.md` tells: no
 * id and no made name of a radio group is in both.
 */
import { type Component, createApp, type FunctionalComponent, h, nextTick } from 'vue';
import { expect, it, onTestFinished } from 'vitest';
import * as library from '@guebbit/vue-ui';
import type { Controls } from '../../../docs/examples/types';
import { asStub } from '../../support/stub';
import { stubPopovers } from '../../support/unit/popover-stub';
import { collectWarnings } from '../../support/unit/warnings';

/** The playground's settings, which hold every required prop. */
const controls = Object.assign(
    {},
    ...Object.values(
        import.meta.glob<Controls>('/docs/examples/*/controls.ts', {
            import: 'default',
            eager: true
        })
    )
) as Controls;

/** Every component once, with what its playground starts with, but for the ids and names in it. */
const Everything: FunctionalComponent = () =>
    Object.entries(library)
        .filter(([name]) => /^Ui[A-Z]/.test(name))
        .map(([name, component]) =>
            h(asStub<Component>(component), {
                ...controls[name].initial,
                id: undefined,
                name: undefined
            })
        );

/** The ids and the names of an app of its own, once it stands in the page. */
const namesOf = async (idPrefix: string): Promise<{ ids: string[]; names: string[] }> => {
    const root = document.createElement('div');
    document.body.append(root);
    const app = createApp(Everything);
    app.config.idPrefix = idPrefix;
    app.mount(root);
    onTestFinished(() => {
        app.unmount();
        root.remove();
    });
    await nextTick();
    const all = (attribute: string): string[] =>
        [...root.querySelectorAll(`[${attribute}]`)].map((one) => one.getAttribute(attribute)!);
    return { ids: all('id'), names: all('name') };
};

it('share no id and no name of a radio group', async () => {
    stubPopovers();
    collectWarnings();
    const reviews = await namesOf('reviews');
    const shop = await namesOf('shop');

    expect(reviews.ids.length).toBeGreaterThan(5);
    expect(reviews.names.length).toBeGreaterThan(10);
    expect(shop.ids).toHaveLength(reviews.ids.length);
    expect(shop.ids.filter((id) => reviews.ids.includes(id))).toEqual([]);
    expect(shop.names.filter((name) => reviews.names.includes(name))).toEqual([]);
});
