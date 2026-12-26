/**
 * @module
 * The root of every component that may be a link or a button.
 *
 * vue-router is found at run time and never imported. `RouterLink` itself is never rendered: it
 * writes `class=""`, which turns a link in a card browser blue, and marks the open page by itself,
 * which css-ui draws as "selected".
 */
import {
    computed,
    type ComputedRef,
    getCurrentInstance,
    type Ref,
    resolveDynamicComponent
} from 'vue';
import {
    type RootProps,
    type RootSettings,
    type RootState,
    takesDisabled
} from '../internal/links';
import { warn } from '../internal/warn';
import { useMisuseCheck } from './use-misuse-check';

/** What vue-router's `useLink` gives, as far as it is used here. */
interface RouterLinkState {
    href: Ref<string>;
    isExactActive: Ref<boolean>;
    navigate: (event?: MouseEvent) => unknown;
}

/** The router of the app: both of its halves, or it does not count. */
interface FoundRouter {
    useLink: (options: { to: Ref<unknown> }) => RouterLinkState;
    resolve: (to: unknown) => unknown;
}

/**
 * Looks for vue-router in the app. A test's stub of `RouterLink`, or a mock of `$router`, has no
 * `useLink` or no `resolve`: that is no router.
 */
const useFoundRouter = (): FoundRouter | undefined => {
    const link = resolveDynamicComponent('RouterLink') as string | Partial<FoundRouter>;

    const { $router: router } = (getCurrentInstance()?.appContext.config.globalProperties ??
        {}) as { $router?: Partial<FoundRouter> };

    if (typeof link === 'string' || typeof link.useLink !== 'function') return undefined;

    if (typeof router?.resolve !== 'function') return undefined;

    return { useLink: link.useLink, resolve: router.resolve };
};

/**
 * Asks the router for a location. An unknown route name, or a parameter that is missing, makes
 * `resolve` throw.
 *
 * @returns the router's own message where it refuses, else `undefined`
 */
const refusalOf = (router: FoundRouter, to: unknown): string | undefined => {
    // eslint-disable-next-line no-restricted-syntax -- vue-router reports a location it refuses only by throwing; uncaught, on a later change of `to`, the whole component would disappear.
    try {
        router.resolve(to);
        return undefined;
    } catch (error) {
        return error instanceof Error ? error.message : String(error);
    }
};

/**
 * Stops a click on an element that is off, as `onClickCapture`. In the capture phase neither the
 * page, nor the app's own listeners, nor what is inside the element gets it.
 */
export const refuseClick = (event: MouseEvent): void => {
    event.preventDefault();
    event.stopImmediatePropagation();
};

/**
 * Decides the root element once, for all components with a link or a button root.
 *
 * | Case | `attrs` |
 * | --- | --- |
 * | `href` | `href` |
 * | `to`, router found | `href` and the router's click |
 * | `to`, no router, or a location it refuses | no `href`; warns |
 * | `href` and `to` | `to` wins; warns |
 * | link, `disabled` or `loading` | no `href`, `role="link"`, `aria-disabled="true"`; no click listener of the app runs, on the link or inside it |
 * | `button` | `type` |
 * | `button`, `fieldset`, `input`, `select`, `textarea` | native `disabled` while `disabled` or `loading` |
 * | `loading` | also `aria-busy="true"`, on a link or a button |
 * | `current`, any tag | `aria-current` |
 * | `label` | `aria-label`, on a link or a button |
 * | `as` with a link | the link wins; warns |
 *
 * Render `attrs` before any attribute of your own, so that its click listener comes first.
 *
 * @example
 * const root = useRoot(props, { name: 'UiButton', tag: 'button' });
 * return () => h(root.value.tag, { ...root.value.attrs, class: … }, [slots.default?.()]);
 */
export const useRoot = (
    props: Readonly<RootProps>,
    settings: RootSettings
): ComputedRef<RootState> => {
    /** `to`, or `undefined` where data that is not there yet gave `null`. */
    const target = computed((): unknown => props.to ?? undefined);

    const router = useFoundRouter();

    /** What the router says against `to`; `undefined` where it has a page for it, or is not asked. */
    const refusal = computed(() =>
        router && target.value !== undefined ? refusalOf(router, target.value) : undefined
    );

    /** Whether the router has a page for `to`. */
    const isKnown = computed(
        () => router !== undefined && target.value !== undefined && refusal.value === undefined
    );

    // Once, also while `to` is unset: it may come later. It never sees a location the router
    // refuses, because Vue reads its `href` again outside our `try`.
    const link = router?.useLink({ to: computed(() => (isKnown.value ? target.value : '')) });

    /** What the root of a link that works leads to. */
    const linkAttributes = (): Record<string, unknown> => {
        if (target.value === undefined) return { href: props.href };
        if (!link || !isKnown.value) return {};
        return { href: link.href.value, onClick: link.navigate };
    };

    const hasHref = (): boolean => (props.href ?? undefined) !== undefined;

    useMisuseCheck(() => {
        const hasTo = target.value !== undefined;
        if (hasTo && hasHref())
            warn(settings.name, '`href` and `to` are both set: `to` wins. Give only one.');
        if (hasTo && !link)
            warn(
                settings.name,
                '`to` needs vue-router in the app, so the link leads nowhere. Use `href`.'
            );
        if (refusal.value !== undefined)
            warn(
                settings.name,
                `the router refuses \`to\`, so the link leads nowhere. It says: ${refusal.value}`
            );

        const tag = props.as ?? settings.tag;
        // Asking for an `a` is no mistake: it brings the types of a link.
        if ((hasTo || hasHref()) && tag !== settings.tag && tag !== 'a')
            warn(
                settings.name,
                tag === 'button'
                    ? '`as="button"` does nothing with `href` or `to`: it is a link. Give only one.'
                    : `\`as="${tag}"\` does nothing with \`href\` or \`to\`: it is an \`<a>\`. Put the \`<${tag}>\` around it.`
            );
    });

    return computed(() => {
        const isLink = target.value !== undefined || hasHref();
        const isOff = props.disabled === true || props.loading === true;

        const isOpenPage =
            settings.autoCurrent === true && isKnown.value && link?.isExactActive.value === true;
        const isCurrent = props.current ?? isOpenPage;
        const tag = isLink ? 'a' : (props.as ?? settings.tag);
        const button = tag === 'button' ? 'button' : undefined;
        const control = isLink ? 'link' : button;
        const answersToActive = settings.answersToActive?.() ?? props.animate === 'active';
        const state = {
            ...(control && props.loading && { 'aria-busy': 'true' }),
            ...(isCurrent && { 'aria-current': settings.currentToken ?? 'page' }),
            ...(control && props.label?.trim() && { 'aria-label': props.label })
        };
        const decided = {
            tag,
            isLink,
            control,
            isCurrent,
            isActive: props.active === true || (isCurrent && answersToActive)
        } as const;

        if (isLink && isOff)
            return {
                ...decided,
                attrs: {
                    role: 'link',
                    'aria-disabled': 'true',
                    ...state,
                    onClickCapture: refuseClick
                }
            };
        if (isLink) return { ...decided, attrs: { ...linkAttributes(), ...state } };
        return {
            ...decided,
            attrs: {
                ...(button && { type: props.type ?? 'button' }),
                ...(isOff && takesDisabled(tag) && { disabled: true }),
                ...state
            }
        };
    });
};
