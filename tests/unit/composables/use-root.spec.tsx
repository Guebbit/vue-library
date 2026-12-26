/**
 * The root of a component that may be a link or a button: one case per row of the table in
 * `use-root.ts`, then the router that is missing, half there, or does not know the route.
 * The production build of the same changes is run in `tests/contract`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type App, createSSRApp, defineComponent, h, nextTick, type PropType } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it, vi } from 'vitest';
import { useRoot } from '../../../src/composables/index';
import type { RootProps, RootSettings, RootState, To } from '../../../src/internal/index';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

/** A component that draws what `useRoot` decides and nothing else. */
const rootComponent = (settings: Partial<RootSettings> = {}) =>
    defineComponent({
        name: 'UiRoot',
        props: {
            as: { type: String, default: undefined },
            href: { type: String, default: undefined },
            to: { type: [String, Object] as PropType<To> },
            current: { type: Boolean, default: undefined },
            disabled: { type: Boolean, default: false },
            loading: { type: Boolean, default: false },
            label: { type: String, default: undefined },
            active: { type: Boolean, default: false },
            animate: { type: String as PropType<RootProps['animate']>, default: undefined },
            type: { type: String as PropType<RootProps['type']>, default: undefined }
        },
        setup(props, { slots }) {
            const root = useRoot(props, { name: 'UiRoot', tag: 'button', ...settings });

            return () => h(root.value.tag, root.value.attrs, slots.default?.());
        }
    });

/** A page that draws nothing. */
const Page = { render: () => null };

/** A router with the pages `/a` and `/b`, standing on `/a`. */
const startedRouter = async () => {
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [
            { path: '/a', component: Page },
            { path: '/b', name: 'b', component: Page },
            { path: '/user/:id', name: 'user', component: Page }
        ]
    });
    await router.push('/a');
    return router;
};

/** What a test gives the app around the root. */
interface Around {
    settings?: Partial<RootSettings>;
    plugins?: Awaited<ReturnType<typeof startedRouter>>[];
    mocks?: Record<string, unknown>;
    components?: Record<string, object>;
}

/** Mounts a root, with plugins or stubs. */
const mountRoot = (
    props: RootProps & { onClick?: () => void },
    { settings, ...global }: Around = {}
) => mount(rootComponent(settings), { props, global, attachTo: document.body });

/** The html of one root in an app of its own. */
const serverHtml = (props: RootProps, prepare?: (app: App) => void): Promise<string> => {
    const app = createSSRApp(rootComponent(), { ...props });
    prepare?.(app);
    return renderToString(app);
};

describe('without a link', () => {
    it.each<[string, RootProps, Partial<RootSettings>, string]>([
        ['a button', {}, {}, '<button type="button"></button>'],
        ['a submit button', { type: 'submit' }, {}, '<button type="submit"></button>'],
        [
            'a disabled button',
            { disabled: true },
            {},
            '<button type="button" disabled=""></button>'
        ],
        [
            'a loading button',
            { loading: true },
            {},
            '<button type="button" disabled="" aria-busy="true"></button>'
        ],
        [
            'a button that is current',
            { current: true },
            {},
            '<button type="button" aria-current="page"></button>'
        ],
        ['another tag', {}, { tag: 'li' }, '<li></li>'],
        [
            'another tag that is current',
            { current: true },
            { tag: 'li', currentToken: 'step' },
            '<li aria-current="step"></li>'
        ],
        ['another tag, disabled', { disabled: true }, { tag: 'li' }, '<li></li>'],
        ['another tag, loading', { loading: true }, { tag: 'li' }, '<li></li>'],
        ['the tag the app chose', { as: 'section' }, { tag: 'div' }, '<section></section>'],
        [
            'its own tag while the chosen one is `null`',
            asStub<RootProps>({ as: null }),
            { tag: 'li' },
            '<li></li>'
        ],
        [
            'a button with a name',
            { label: 'X' },
            {},
            '<button type="button" aria-label="X"></button>'
        ],
        ['no blank name', { label: ' ' }, {}, '<button type="button"></button>'],
        ['no name on another tag', { label: 'X' }, { tag: 'li' }, '<li></li>']
    ])('draws %s', (_, props, settings, html) => {
        expect(mountRoot(props, { settings }).html()).toBe(html);
    });

    it.each(['button', 'fieldset', 'input', 'select', 'textarea'])(
        'disables a <%s> natively, `loading` too',
        (tag) => {
            for (const props of [{ disabled: true }, { loading: true }]) {
                expect(mountRoot({ as: tag, ...props }).attributes()).toHaveProperty('disabled');
            }
            expect(mountRoot({ as: tag }).attributes()).not.toHaveProperty('disabled');
        }
    );
});

describe('`href`', () => {
    it.each<[string, RootProps, string]>([
        ['a link', { href: '/x' }, '<a href="/x"></a>'],
        ['a link instead of the chosen tag', { href: '/x', as: 'div' }, '<a href="/x"></a>'],
        ['the open page', { href: '/x', current: true }, '<a href="/x" aria-current="page"></a>'],
        ['not the open page', { href: '/x', current: false }, '<a href="/x"></a>'],
        [
            'a disabled link',
            { href: '/x', disabled: true },
            '<a role="link" aria-disabled="true"></a>'
        ],
        [
            'a loading link',
            { href: '/x', loading: true },
            '<a role="link" aria-disabled="true" aria-busy="true"></a>'
        ]
    ])('draws %s', (_, props, html) => {
        expect(mountRoot(props).html()).toBe(html);
    });

    it("keeps the app's click listener quiet while the link is off", async () => {
        const onClick = vi.fn();
        const outside = vi.fn();
        const wrapper = mountRoot({ href: '#x', disabled: true, onClick });
        document.body.addEventListener('click', outside, { once: true });

        await wrapper.trigger('click');

        expect(onClick).not.toHaveBeenCalled();
        expect(outside).not.toHaveBeenCalled();

        await wrapper.setProps({ disabled: false });
        await wrapper.trigger('click');

        expect(onClick).toHaveBeenCalledOnce();
        expect(outside).toHaveBeenCalledOnce();
    });

    it.each<[string, (listener: () => void) => object]>([
        ['`@click.once`', (listener) => ({ attrs: { onClickOnce: listener } })],
        ['`@click.capture`', (listener) => ({ attrs: { onClickCapture: listener } })],
        [
            '`@click` on an element inside',
            (listener) => ({ slots: { default: () => h('i', { onClick: listener }) } })
        ]
    ])('keeps %s quiet too, until the link is on again', async (_, given) => {
        const listener = vi.fn();
        const wrapper = mount(rootComponent(), {
            props: { href: '#x', disabled: true },
            attachTo: document.body,
            ...given(listener)
        });

        /** Clicks what is innermost, as a pointer does. */
        const press = () =>
            (wrapper.find('i').exists() ? wrapper.get('i') : wrapper).trigger('click');

        await press();

        expect(listener).not.toHaveBeenCalled();

        await wrapper.setProps({ disabled: false });
        await press();

        expect(listener).toHaveBeenCalledOnce();
    });

    it('counts as unset while it is `null`', () => {
        expect(mountRoot(asStub<{ href?: undefined }>({ href: null })).html()).toBe(
            '<button type="button"></button>'
        );
    });
});

describe('`as` beside a link', () => {
    it.each([
        ['li', 'it is an `<a>`. Put the `<li>` around it.'],
        ['button', 'it is a link. Give only one.']
    ])('%s warns, with the way out', (tag, advice) => {
        const warnings = collectWarnings();

        expect(mountRoot({ as: tag, href: '/x' }, { settings: { tag: 'div' } }).html()).toBe(
            '<a href="/x"></a>'
        );
        expect(warnings).toEqual([
            `UiRoot: \`as="${tag}"\` does nothing with \`href\` or \`to\`: ${advice}`
        ]);
    });

    it.each(['div', 'a', undefined])('%s is right', (tag) => {
        const warnings = collectWarnings();

        mountRoot({ as: tag, href: '/x' }, { settings: { tag: 'div' } });

        expect(warnings).toEqual([]);
    });
});

describe('what it says about itself', () => {
    /** The state of a root, as a component reads it. */
    const stateOf = (props: RootProps, settings: Partial<RootSettings> = {}): RootState => {
        const seen: RootState[] = [];
        mount({
            setup() {
                const root = useRoot(props, { name: 'UiRoot', tag: 'div', ...settings });
                return () => {
                    seen.push(root.value);
                };
            }
        });
        return seen[0];
    };

    it('`control` is what a user can press', () => {
        expect(stateOf({ href: '/x', disabled: true }).control).toBe('link');
        expect(stateOf({ as: 'button' }).control).toBe('button');
        expect(stateOf({}).control).toBeUndefined();
    });

    it.each<[RootProps, Partial<RootSettings>, boolean]>([
        [{ active: true }, {}, true],
        [{ current: true }, {}, false],
        [{ current: true, animate: 'hover' }, {}, false],
        [{ current: true, animate: 'active' }, {}, true],
        [{ animate: 'active' }, {}, false],
        [{ current: true }, { answersToActive: () => true }, true],
        [{ current: true, animate: 'active' }, { answersToActive: () => false }, false]
    ])('%o %o: `isActive` is %s', (props, settings, isActive) => {
        expect(stateOf(props, settings).isActive).toBe(isActive);
    });
});

describe('`to` with a router', () => {
    it('has the address of the route, and follows it without a reload', async () => {
        const router = await startedRouter();
        const wrapper = mountRoot({ to: { name: 'b' } }, { plugins: [router] });

        expect(wrapper.html()).toBe('<a href="/b"></a>');

        await wrapper.trigger('click');
        await flushPromises();

        expect(router.currentRoute.value.path).toBe('/b');
    });

    it('goes nowhere while the link is off', async () => {
        const router = await startedRouter();
        const wrapper = mountRoot({ to: '/b', loading: true }, { plugins: [router] });

        await wrapper.trigger('click');
        await flushPromises();

        expect(wrapper.attributes('href')).toBeUndefined();
        expect(router.currentRoute.value.path).toBe('/a');
    });

    it('marks the open page by itself only where the component asks for it', async () => {
        const plugins = [await startedRouter()];
        const settings = { autoCurrent: true };

        expect(mountRoot({ to: '/a' }, { plugins }).html()).toBe('<a href="/a"></a>');
        expect(mountRoot({ to: '/a' }, { plugins, settings }).html()).toBe(
            '<a href="/a" aria-current="page"></a>'
        );
        expect(mountRoot({ to: '/b' }, { plugins, settings }).html()).toBe('<a href="/b"></a>');
        expect(mountRoot({ to: '/a', current: false }, { plugins, settings }).html()).toBe(
            '<a href="/a"></a>'
        );
        expect(mountRoot({ href: '/x' }, { plugins, settings }).html()).toBe('<a href="/x"></a>');
        expect(mountRoot({}, { plugins, settings }).html()).toBe('<button type="button"></button>');
    });

    it('wins over `href`, with one warning for ten links', async () => {
        const warnings = collectWarnings();
        const plugins = [await startedRouter()];
        const links = Array.from({ length: 10 }, () =>
            mountRoot({ href: '/x', to: '/b' }, { plugins }).attributes('href')
        );

        expect(new Set(links)).toEqual(new Set(['/b']));
        expect(warnings).toEqual([
            'UiRoot: `href` and `to` are both set: `to` wins. Give only one.'
        ]);
    });

    it('counts as unset while it is `null`', async () => {
        const warnings = collectWarnings();
        const plugins = [await startedRouter()];
        const missing = asStub<{ to?: undefined }>({ to: null });

        expect(mountRoot({ ...missing, href: '/x' }, { plugins }).html()).toBe('<a href="/x"></a>');
        expect(mountRoot(missing, { plugins }).html()).toBe('<button type="button"></button>');
        expect(warnings).toEqual([]);
    });

    it("says what the router said, when a route's parameter is missing", async () => {
        const warnings = collectWarnings();
        const plugins = [await startedRouter()];

        expect(mountRoot({ to: { name: 'user' } }, { plugins }).html()).toBe('<a></a>');
        expect(warnings).toEqual([expect.stringContaining('Missing required param "id"')]);
    });

    it('may come, change, lead nowhere and go', async () => {
        const warnings = collectWarnings();
        const wrapper = mountRoot({}, { plugins: [await startedRouter()] });
        const seen: string[] = [];
        const steps: RootProps[] = [
            { to: '/a' },
            { to: { name: 'b' } },
            { to: asStub<{ name: 'b' }>({ name: 'nope' }) },
            { to: '/a' },
            { to: undefined, href: '/x' },
            { href: undefined }
        ];

        for (const props of steps) {
            await wrapper.setProps(props);
            seen.push(wrapper.html());
        }

        expect(seen).toEqual([
            '<a href="/a"></a>',
            '<a href="/b"></a>',
            '<a></a>',
            '<a href="/a"></a>',
            '<a href="/x"></a>',
            '<button type="button"></button>'
        ]);
        expect(warnings).toEqual([expect.stringContaining('the router refuses `to`')]);
    });

    it('may name an unknown route from the start', async () => {
        const warnings = collectWarnings();
        const plugins = [await startedRouter()];

        expect(mountRoot({ to: { name: 'nope' } }, { plugins }).html()).toBe('<a></a>');
        expect(warnings).toHaveLength(1);
    });

    it('is not asked of the router while it is unset', async () => {
        const print = vi.spyOn(console, 'warn');

        mountRoot({ href: '/x' }, { plugins: [await startedRouter()] });
        await nextTick();

        expect(print).not.toHaveBeenCalled();
    });
});

describe('`to` without a whole router', () => {
    /** What a test of an app puts in place of RouterLink. */
    const components = { RouterLink: { render: () => null } };

    it.each<[string, Around]>([
        ['none', {}],
        ['a stub of RouterLink', { components }],
        ['a stub and a mocked $router', { components, mocks: { $router: { push: vi.fn() } } }],
        ['a mocked $router alone', { mocks: { $router: { resolve: vi.fn() } } }],
        [
            'a whole RouterLink and a mocked $router',
            {
                components: { RouterLink: { useLink: vi.fn(), render: () => null } },
                mocks: { $router: { push: vi.fn() } }
            }
        ]
    ])('%s: a dead link and a warning', (_, around) => {
        const warnings = collectWarnings();

        expect(mountRoot({ to: '/b' }, around).html()).toBe('<a></a>');
        expect(warnings).toEqual([expect.stringContaining('`to` needs vue-router')]);
    });

    it('still wins over `href`, with both warnings', () => {
        const warnings = collectWarnings();

        expect(mountRoot({ to: '/b', href: '/x' }).html()).toBe('<a></a>');
        expect(warnings).toHaveLength(2);
    });
});

describe('server html', () => {
    it('has the address of a route', async () => {
        const router = await startedRouter();

        expect(await serverHtml({ to: { name: 'b' } }, (app) => app.use(router))).toBe(
            '<a href="/b"></a>'
        );
    });

    it('has a dead link without a router', async () => {
        const warnings = collectWarnings();

        expect(await serverHtml({ to: '/b' })).toBe('<a></a>');
        // The page says it, once it is awake.
        expect(warnings).toEqual([]);
    });
});
