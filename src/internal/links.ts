/**
 * @module
 * A root that may be a link or a button: its types, and which tags can be
 * disabled. What decides the root is the composable `useRoot`.
 */
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, GlobalComponents } from 'vue';
import type { Animate } from './option-table';

/** What `to` takes in an app without vue-router's types. */
export interface PlainLocation {
    path?: string;
    name?: string;
    params?: Record<string, string>;
    query?: Record<string, string>;
    hash?: string;
    replace?: boolean;
}

/**
 * `to`: the router's own location type when the app has vue-router, else a plain location. It is
 * read from Vue's list of global components, so vue-router is never imported.
 *
 * @example to: { type: [String, Object] as PropType<To> } // no `default`: it would write vue-router into our types
 */
export type To = GlobalComponents extends {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the arguments of a component's constructor are nobody's business here, and `unknown` would not match.
    RouterLink: new (...arguments_: any) => { $props: { to: infer Location } };
}
    ? Location
    : string | PlainLocation;

/**
 * The props `useRoot` reads. A component declares the ones it offers. `as` is a closed list of
 * tags per component, the first being its default.
 */
export interface RootProps {
    as?: string;
    href?: string;
    to?: To;
    current?: boolean;
    disabled?: boolean;
    loading?: boolean;
    /** Button roots only. Unset means `'button'`. */
    type?: 'button' | 'submit' | 'reset';
    /** The accessible name. Written on a link or a button, never on a plain element. */
    label?: string;
    /** Selected: read for {@link RootState.isActive}. */
    active?: boolean;
    /** The motion: with `'active'`, `current` counts as `active`. */
    animate?: Animate;
}

/** What a component tells `useRoot` about itself. */
export interface RootSettings {
    /** The component's Vue name, for warnings. */
    name: string;
    /** The tag when there is no link and no `as`. */
    tag: string;
    /**
     * `true` only for list rows, strips and fan: with `to`, the open page is marked by itself
     * unless `current` is set. Everywhere else only `current` marks it.
     */
    autoCurrent?: boolean;
    /** Value of `aria-current`. Default `'page'`; timeline slots `'step'`. */
    currentToken?: 'page' | 'step';
    /** Whether `current` counts as `active` too. Unset: with `animate="active"`. */
    answersToActive?: () => boolean;
}

/** What `useRoot` decided. */
export interface RootState {
    /** `'a'` whenever `href` or `to` is set, disabled or not. */
    tag: string;
    /** Whether the root is a link, disabled or not. */
    isLink: boolean;
    /** What the user can press: the root is a link or a button, disabled or not. */
    control: 'link' | 'button' | undefined;
    /** `aria-current` is written. */
    isCurrent: boolean;
    /** Whether css-ui's class `active` is written: `active`, or `current` where the motion answers to it. */
    isActive: boolean;
    /** Spread on the root element. Holds no `class` and no `style`. */
    attrs: Readonly<Record<string, unknown>>;
}

/** The tags with a native `disabled`. On any other tag only a class can say it. */
const DISABLEABLE = new Set(['button', 'fieldset', 'input', 'select', 'textarea']);

/**
 * Whether a tag knows the native attribute `disabled`, which css-ui reads.
 *
 * @example takesDisabled('fieldset') // true
 */
export const takesDisabled = (tag: string): boolean => DISABLEABLE.has(tag);

/**
 * How a button opens a dialog or a popover without script. Vue 3.5's own types do not know them.
 * https://developer.mozilla.org/en-US/docs/Web/API/Invoker_Commands_API
 */
export interface InvokerAttributes {
    popovertarget?: string;
    popovertargetaction?: 'toggle' | 'show' | 'hide';
    /** `'show-modal'`, `'close'`, `'request-close'`, or a word of the app's own that starts with `--`. */
    command?: string;
    commandfor?: string;
    /** The `id` of a tooltip that opens while this has the pointer or the focus. */
    interestfor?: string;
}

/**
 * The native attributes of a root that may be a button or a link: second argument of
 * `PublicComponent`. A root that is never a button takes Vue's `AnchorHTMLAttributes`, so a stray
 * `disabled` or `form` is a type error.
 */
export type LinkRootAttributes = ButtonHTMLAttributes &
    Omit<AnchorHTMLAttributes, keyof ButtonHTMLAttributes> &
    InvokerAttributes;
