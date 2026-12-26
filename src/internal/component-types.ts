/**
 * @module
 * The casts that give a component its public types.
 *
 * Each `.tsx` file has two names: `UiButtonRaw`, the component as declared, which the API tables
 * read, and `UiButton`, the same object with native attributes, typed slots and, for generics, the
 * item type.
 *
 * @example
 * export const UiButtonRaw = defineComponent({ name: 'UiButton', … });
 * export const UiButton = UiButtonRaw as unknown as PublicComponent<typeof UiButtonRaw, LinkRootAttributes>;
 * export type UiButtonProps = OwnProps<typeof UiButtonRaw>;
 */
import type {
    AllowedComponentProps,
    Component,
    ComponentCustomProps,
    FunctionalComponent,
    IntrinsicElementAttributes,
    VNodeChild,
    VNodeProps
} from 'vue';
import type { JSX } from 'vue/jsx-runtime';
import type { InvokerAttributes } from './links';

/** Any component's constructor type. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- Vue's own component types are written this way: with `unknown` no real component would match.
export type AnyComponent = new (...arguments_: any) => { $props: any; $slots: any };

/** The TSX prop that types slots; it takes plain content too, for `/jsx-slots`. */
export interface SlotsProp<TSlots> {
    'v-slots'?: TSlots | (() => VNodeChild) | VNodeChild;
}

/**
 * Own props, the native attributes of `TNative` that ours do not name, and the slots. HTML's old
 * `color` is left out: it would compile on a component without such a prop, and do nothing.
 */
export type PublicProps<TProps, TSlots, TNative, TRules = unknown> = TProps &
    Omit<TNative, keyof TProps | 'color'> &
    SlotsProp<TSlots> &
    TRules;

/**
 * The one typed cast. `TNative` is the attributes of the element that receives the fallthrough
 * attributes. `TRules` is an optional rule across props, written loosely so that
 * `href={maybeUndefined}` still compiles; keep a `warn` beside it.
 *
 * @example TRules: { href?: string; type?: never } | { href?: undefined; type?: 'button' | 'submit' }
 */
export type PublicComponent<TComponent extends AnyComponent, TNative, TRules = unknown> = Omit<
    TComponent,
    never
> &
    (new (
        props: PublicProps<
            InstanceType<TComponent>['$props'],
            InstanceType<TComponent>['$slots'],
            TNative,
            TRules
        >
    ) => Omit<InstanceType<TComponent>, '$props'> & {
        $props: PublicProps<
            InstanceType<TComponent>['$props'],
            InstanceType<TComponent>['$slots'],
            TNative,
            TRules
        >;
    });

/**
 * The same props under no name. `h()` compares the props it gets with the widest ones: of two types
 * with one name TypeScript may compare only the type arguments, and then refuses right props, in one
 * file and not in the next.
 */
type Unnamed<T> = { [Name in keyof T]: T[Name] };

/**
 * The same cast for a generic component. `TProps` holds the events too, as `onSelect?: …`; without
 * `TEmit` the API tables lose the events.
 *
 * @example
 * export const UiList = UiListRaw as unknown as new <T>(
 *     props: PublicProps<UiListProps<T>, UiListSlots<T>, HTMLAttributes>
 * ) => GenericInstance<UiListProps<T>, UiListSlots<T>, UiListEmit<T>, HTMLAttributes>;
 */
export interface GenericInstance<TProps, TSlots, TEmit, TNative, TRules = unknown> {
    /** With Vue's own `key` and `ref`, which a template asks for by `strictTemplates`. */
    $props: PublicProps<Unnamed<TProps>, TSlots, TNative, TRules> &
        VNodeProps &
        AllowedComponentProps;
    $slots: TSlots;
    $emit: TEmit;
    /** The root element, for a template ref. */
    $el: HTMLElement;
}

/**
 * A listener as a prop of a generic component. `TGiven` is one of the component's type parameters,
 * `TWidest` its constraint.
 *
 * `h()` knows a generic component only with its widest types, and would refuse every listener for a
 * narrower value. So for the widest type alone the listener is written as a method, whose argument
 * TypeScript compares both ways. In TSX and templates, where the type is known, it stays exact.
 *
 * @example 'onUpdate:modelValue'?: Listener<Told<T>, ChoiceValue, T>
 */
export type Listener<TValue, TWidest, TGiven> = [TWidest] extends [TGiven]
    ? {
          listener(value: TValue): void;
      }['listener']
    : (value: TValue) => void;

/**
 * The prop `itemKey`: gives the key of an item of the app's own type. For the widest type a method,
 * for the reason of {@link Listener}.
 *
 * @example itemKey?: ItemKey<T, unknown, T>
 */
export type ItemKey<TItem, TWidest, TGiven> = [TWidest] extends [TGiven]
    ? {
          itemKey(item: TItem, index: number): string | number;
      }['itemKey']
    : (item: TItem, index: number) => string | number;

/** Any component written as a function. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- as `AnyComponent`: with `unknown` no real component would match.
export type AnyFunctionalComponent = FunctionalComponent<any, any, any, any>;

/**
 * What names a component that has no words of its own: its `label`, or the id of an element that
 * holds the name. One of them has to be there. The `TRules` of the cast.
 *
 * `label` comes last: where both are missing, TypeScript names the last one.
 */
export type NameRules = { label?: string; 'aria-labelledby': string } | { label: string };

/**
 * Props that hold a `label`, in the two forms such a component needs: `Named` for the exported
 * `Ui…Props`, which an app hands on as a whole and so must hold the name, and `Nameable` for the
 * cast, where {@link NameRules} asks for one of the two.
 */
export type Named<TProps> = Omit<TProps, 'label'> & { label: string };

/** See {@link Named}. */
export type Nameable<TProps> = Omit<TProps, 'label'> & { label?: string };

/**
 * Props with the `id` a button names to open the box, for the exported `Ui…Props` of a popover. The
 * cast leaves it out where the box is `inPage`.
 */
export type Identified<TProps> = Omit<TProps, 'id'> & { id: string };

/** The component's own props, without Vue's: what each `Ui…Props` type is. */
export type OwnProps<TComponent extends AnyComponent> = Omit<
    InstanceType<TComponent>['$props'],
    // eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents -- empty here, but an app or a plugin adds props to `ComponentCustomProps`.
    keyof VNodeProps | keyof AllowedComponentProps | keyof ComponentCustomProps
>;

/**
 * What `as` takes on the four effect wrappers: line, popup, rollup, border. Every other
 * `as` is a closed list of tags. Not `keyof JSX.IntrinsicElements`, which is any text: `buton` would
 * be right. An element of the app's own has a hyphen in its name.
 */
export type HostTarget =
    | keyof IntrinsicElementAttributes
    | `${string}-${string}`
    | AnyComponent
    | AnyFunctionalComponent;

/**
 * Runtime type of that `as`.
 *
 * @example as: { type: [String, Object, Function] as PropType<HostRuntime>, default: 'div' }
 */
export type HostRuntime = string | Component;

/** The props of the host a wrapper stands on. */
export type HostProps<THost> = THost extends AnyComponent
    ? InstanceType<THost>['$props']
    : THost extends FunctionalComponent<infer TProps, infer _TEmits, infer _TSlots, infer _TEmit>
      ? TProps & VNodeProps & AllowedComponentProps
      : THost extends 'button'
        ? JSX.IntrinsicElements['button'] & InvokerAttributes
        : THost extends keyof JSX.IntrinsicElements
          ? JSX.IntrinsicElements[THost]
          : never;

/** The slots of the host a wrapper stands on. */
export type HostSlots<THost> = THost extends AnyComponent
    ? InstanceType<THost>['$slots']
    : { default?: () => VNodeChild };

/**
 * The cast for a wrapper: the host's props, events and slots stay typed. A generic host loses its
 * item type: put the effect on an element around it.
 *
 * @example UiHighlightLineRaw as unknown as WrapperComponent<OwnProps<typeof UiHighlightLineRaw>, 'span'>
 */
export type WrapperComponent<TOptions, TDefault extends HostTarget> = new <
    THost extends HostTarget = TDefault
>(
    props: Omit<TOptions, 'as'> & { as?: THost } & Omit<HostProps<THost>, keyof TOptions | 'as'>
) => {
    $props: Omit<TOptions, 'as'> & { as?: THost } & Omit<HostProps<THost>, keyof TOptions | 'as'>;
    $slots: HostSlots<THost>;
    /** The host's root element, for a template ref. */
    $el: HTMLElement;
};
