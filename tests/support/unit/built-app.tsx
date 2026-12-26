/**
 * @module
 * A small app that `production-build.spec.ts` builds with Vite, in production and in development:
 * everything in the library that warns, and links whose `to` comes, changes and goes.
 *
 * It is the entry of a real bundle: it has no exports, and leaves its two functions on `globalThis`.
 */
import { createApp, defineComponent, h, nextTick, shallowRef } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { useFieldControl, useNestedControlCheck, useRoot } from '../../../src/composables/index';
import { UiHighlightLine } from '../../../src/components/highlight-line/index';
import { UiText } from '../../../src/components/text/index';
import { UiFixture, type UiFixtureProps } from '../../../src/internal/fixture/UiFixture';
import {
    dateParts,
    fieldKey,
    formatNumber,
    headingTag,
    monthParts,
    toTriplet
} from '../../../src/internal/index';

/** What the built bundle leaves behind for the spec. */
export interface BuiltApp {
    /** Draws a link through a list of props, and gives the html after each. */
    walkLink: (steps: readonly UiFixtureProps[]) => Promise<string[]>;
    /** Does one of everything the library warns about. */
    misuse: () => void;
}

/** A card as the real ones will be: the whole box may be a link. */
const Card = defineComponent({
    name: 'UiCard',
    props: { href: { type: String, default: undefined } },
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiCard', tag: 'div' });

        useNestedControlCheck('UiCard', element, root);

        return () => h(root.value.tag, { ref: element, ...root.value.attrs }, slots.default?.());
    }
});

/** A control inside a Field that has another id. */
const Control = defineComponent({
    name: 'UiInput',
    inheritAttrs: false,
    setup(_, { attrs }) {
        const field = useFieldControl('single');

        return () => <input {...field.value} {...attrs} />;
    }
});

/** A place in the page for one app. */
const place = (): HTMLElement => {
    const element = document.createElement('div');
    document.body.append(element);
    return element;
};

/** A page that draws nothing. */
const Page = { render: () => null };

const builtApp: BuiltApp = {
    walkLink: async (steps) => {
        const props = shallowRef<UiFixtureProps>({});
        const app = createApp({ render: () => <UiFixture {...props.value} /> });
        const router = createRouter({
            history: createMemoryHistory(),
            routes: [
                { path: '/a', component: Page },
                { path: '/b', name: 'b', component: Page }
            ]
        });
        app.use(router);
        await router.push('/a');
        const element = place();
        app.mount(element);
        const seen: string[] = [];
        for (const step of steps) {
            props.value = step;
            await nextTick();
            seen.push(element.firstElementChild?.outerHTML.replaceAll(/<!--.*?-->/g, '') ?? 'gone');
        }
        app.unmount();
        return seen;
    },
    misuse: () => {
        const field = {
            controlId: { value: 'field' },
            labelId: { value: undefined },
            describedBy: { value: undefined },
            errorId: { value: undefined },
            invalid: { value: false },
            required: { value: false },
            enter: () => {}
        };
        const app = createApp({
            render: () => [
                <UiFixture color="success" href="/x" to="/b" />,
                <Card href="/x">
                    <button type="button" />
                </Card>,
                h(Control, { id: 'own' }),
                <UiText as="button">
                    <a href="/y">y</a>
                </UiText>,
                <UiText as="button" />,
                <UiText as="button" href="/x">
                    x
                </UiText>,
                <UiText label="x">x</UiText>,
                <UiHighlightLine position="bottom">x</UiHighlightLine>
            ]
        });
        app.provide(fieldKey as symbol, field);
        app.mount(place());
        toTriplet('#nope');
        headingTag(9 as never, 'UiCard');
        dateParts('nope', {}, 'UiCard');
        dateParts('2026-12-25', { locale: 'en_US', timeZone: 'Nope/Zone' }, 'UiCard');
        monthParts('nope', {}, 'UiCard');
        formatNumber(1, { style: 'currency' }, 'UiCard');
    }
};

Object.assign(globalThis, { builtApp });
