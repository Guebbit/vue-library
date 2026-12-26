/**
 * The types of the base: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run. What only a template shows is in `base.template.vue`.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    type SlotsType,
    type VNodeChild
} from 'vue';
import type { RouteLocationRaw } from 'vue-router';
import { expectTypeOf } from 'vitest';
import type { Color, ColorMap } from '@guebbit/vue-ui';
import { UiFixture, type UiFixtureProps } from '../../src/internal/fixture/UiFixture';
import {
    type Bound,
    dateParts,
    type GenericInstance,
    hasContent,
    type Held,
    type HeldValues,
    type HostClassFunction,
    type HostRuntime,
    type ImageSource,
    type LinkRootAttributes,
    optionClasses,
    type OptionTable,
    type OptionValue,
    type OptionValues,
    type OwnProps,
    type PartList,
    type PublicComponent,
    type PublicProps,
    type Sent,
    slotClass,
    type To,
    toTriplet,
    type Vars,
    varStyle,
    type VarTable,
    type WrapperComponent
} from '../../src/internal/index';
import { asStub } from '../support/stub';

/** What the components below draw: they are only compiled. */
const drawNothing = () => null;

/* --- the option table ------------------------------------------------------------------------ */

/** One option of each kind. */
const options = {
    variant: { filled: null, tonal: 'x-tonal' },
    animate: { hover: 'x-hover', active: 'x-active' },
    bars: { 5: 'x-five', 6: 'x-six' },
    block: { true: 'x-block' }
} as const satisfies OptionTable;

expectTypeOf<OptionValue<typeof options, 'variant'>>().toEqualTypeOf<'filled' | 'tonal'>();

expectTypeOf<OptionValue<typeof options, 'bars'>>().toEqualTypeOf<5 | 6>();

expectTypeOf<OptionValue<typeof options, 'block'>>().toEqualTypeOf<boolean>();

optionClasses(options, { animate: ['hover', 'active'], bars: 5, block: false });

// @ts-expect-error -- a word the table does not have
({ animate: 'once' }) satisfies OptionValues<typeof options>;

// @ts-expect-error -- a number the table does not have
({ bars: 7 }) satisfies OptionValues<typeof options>;

// @ts-expect-error -- the shared word is `outlined`
({ variant: { outline: 'x' } }) satisfies OptionTable;

// @ts-expect-error -- a colour is never in a table
({ color: { primary: 'x' } }) satisfies OptionTable;

// Not every css-ui root has a class.
({ icon: 'x-icon' }) satisfies PartList;

/* --- colour ----------------------------------------------------------------------------------- */

// As an app does it, by the public name. A key of its own: other type tests use `brand` as an unknown one.
declare module '@guebbit/vue-ui' {
    interface ColorMap {
        baseTypeTest: true;
    }
}

expectTypeOf<Color>().toEqualTypeOf<
    'primary' | 'secondary' | 'success' | 'error' | 'surface' | 'baseTypeTest'
>();

expectTypeOf<ColorMap['baseTypeTest']>().toEqualTypeOf<true>();

<UiFixture color="baseTypeTest" />;

// @ts-expect-error -- a colour nobody declared
<UiFixture color="brand" />;

toTriplet('#00bcd4');

toTriplet([0, 188, 212]);

// @ts-expect-error -- only hex text
toTriplet('red');

// @ts-expect-error -- three numbers
toTriplet([0, 188]);

/* --- variables -------------------------------------------------------------------------------- */

/** One variable of each kind. */
const vars = {
    prefix: 'x',
    names: { padding: 'css', scale: 'number', 'main-color': 'triplet', fold: 'color' }
} as const satisfies VarTable;

varStyle(vars, { padding: '1px', scale: 2, 'main-color': '0 188 212', fold: '#00bcd4' });

varStyle(vars, { scale: 'var(--x)', 'main-color': 'var(--y)', fold: 'rgb(0 188 212)' });

varStyle(vars, { 'main-color': '0 188 212 / 0.5' });

// @ts-expect-error -- a name css-ui does not have
({ paddin: '1px' }) satisfies Vars<typeof vars>;

// @ts-expect-error -- a length needs its unit, so it is text
({ padding: 1 }) satisfies Vars<typeof vars>;

// @ts-expect-error -- a triplet has no commas
({ 'main-color': '0, 188, 212' }) satisfies Vars<typeof vars>;

// @ts-expect-error -- a whole colour, not a triplet
({ fold: '0 188 212' }) satisfies Vars<typeof vars>;

/* --- a component and its public types --------------------------------------------------------- */

<UiFixture variant="tonal" size="lg" color="primary" block vars={{ padding: '12px' }} />;

<UiFixture id="a" title="b" form="c" popovertarget="d" onFocus={() => undefined} />;

<UiFixture href="/a" target="_blank" to={{ name: 'a' }} />;

<UiFixture onPress={(event) => event.clientX} v-slots={{ icon: () => <svg /> }} />;

// @ts-expect-error -- `tonl` is no variant
<UiFixture variant="tonl" />;

// @ts-expect-error -- css-ui draws no `once` for a button
<UiFixture animate="once" />;

// @ts-expect-error -- a colour value where the variable wants a triplet
<UiFixture vars={{ 'main-color': '#00bcd4' }} />;

// @ts-expect-error -- no such prop or attribute
<UiFixture varient="tonal" />;

// @ts-expect-error -- the event is a mouse event
<UiFixture onPress={(event: KeyboardEvent) => event.key} />;

// @ts-expect-error -- no such slot
<UiFixture v-slots={{ icno: () => <svg /> }} />;

h(UiFixture, { variant: 'tonal' }, () => 'x');

// @ts-expect-error -- the same through `h`
h(UiFixture, { variant: 'tonl' });

({ variant: 'tonal', disabled: true }) satisfies UiFixtureProps;

// @ts-expect-error -- the own props, without native attributes
({ id: 'a' }) satisfies UiFixtureProps;

/** A component without a colour. */
const PlainRaw = defineComponent({
    name: 'UiPlain',
    props: { label: { type: String, default: undefined }, href: String, type: String },
    setup: () => drawNothing
});

const Plain = asStub<PublicComponent<typeof PlainRaw, LinkRootAttributes>>(PlainRaw);

<Plain id="a" />;

// @ts-expect-error -- HTML's old `color` attribute would compile, and do nothing
<Plain color="primary" />;

/** A rule across two props, loose enough for a value that may be missing. */
type LinkOrButton = { href?: string; type?: never } | { href?: undefined; type?: 'submit' };

const Ruled = asStub<PublicComponent<typeof PlainRaw, LinkRootAttributes, LinkOrButton>>(PlainRaw);

<Ruled href={asStub<{ href?: string }>({}).href} />;

<Ruled type="submit" />;

// @ts-expect-error -- a link has no `type`
<Ruled href="/a" type="submit" />;

/* --- a generic component ---------------------------------------------------------------------- */

/** Its props, the event included. */
interface ListProps<T> {
    items: readonly T[];
    onSelect?: (item: T) => void;
}

/** Its slots. */
interface ListSlots<T> {
    item?: (scope: { item: T }) => VNodeChild;
}

const ListRaw = defineComponent({
    name: 'UiList',
    props: { items: { type: Array as PropType<readonly unknown[]>, required: true } },
    emits: { select: (_item: unknown) => true },
    slots: Object as SlotsType<ListSlots<unknown>>,
    setup: () => drawNothing
});

const List =
    asStub<
        new <T>(
            props: PublicProps<ListProps<T>, ListSlots<T>, HTMLAttributes>
        ) => GenericInstance<
            ListProps<T>,
            ListSlots<T>,
            (event: 'select', item: T) => void,
            HTMLAttributes
        >
    >(ListRaw);

<List
    id="a"
    items={[{ price: 1 }]}
    onSelect={(item) => item.price.toFixed(2)}
    v-slots={{ item: ({ item }) => item.price.toFixed(2) }}
/>;

// @ts-expect-error -- the item has no `cost`
<List items={[{ price: 1 }]} onSelect={(item: { cost: number }) => item.cost} />;

/* --- a wrapper on any host -------------------------------------------------------------------- */

const LineRaw = defineComponent({
    name: 'UiLine',
    props: {
        as: { type: [String, Object, Function] as PropType<HostRuntime>, default: 'span' },
        tight: { type: Boolean, default: false }
    },
    setup: () => drawNothing
});

const Line = asStub<WrapperComponent<OwnProps<typeof LineRaw>, 'span'>>(LineRaw);

<Line id="a" tight />;

<Line as="a" href="/x" />;

<Line as={UiFixture} variant="tonal" tight />;

h(Line, { tight: true });

// @ts-expect-error -- the host's own type decides
<Line as={UiFixture} variant="tonl" />;

// @ts-expect-error -- a link has `href`
<Line as="a" hreff="/x" />;

/* --- the rest ----------------------------------------------------------------------------------- */

// vue-router is installed here, so `to` is the router's own type.
expectTypeOf<To>().toEqualTypeOf<RouteLocationRaw>();

// @ts-expect-error -- a number is no location
5 satisfies To;

// @ts-expect-error -- a picture needs its `alt`, empty or not
({ src: '/a.png' }) satisfies ImageSource;

// What a typed slot returns goes in as it is.
slotClass(asStub<InstanceType<typeof UiFixture>['$slots']>({}).icon?.(), 'x');

hasContent(asStub<InstanceType<typeof UiFixture>['$slots']>({}).icon?.());

// One literal is widened, so that a single value fits a list of text; a union stays exact.
expectTypeOf<Bound<'golden'>>().toEqualTypeOf<string>();

expectTypeOf<Bound<1>>().toEqualTypeOf<number>();

expectTypeOf<Bound<'a' | 'b'>>().toEqualTypeOf<'a' | 'b'>();

expectTypeOf<Held<'a' | 'b'>>().toEqualTypeOf<'a' | 'b' | null>();

expectTypeOf<Held<'a' | 'b', true>>().toEqualTypeOf<readonly ('a' | 'b')[]>();

expectTypeOf<Sent<'a' | 'b', true>>().toEqualTypeOf<('a' | 'b')[]>();

expectTypeOf<Sent<'a' | 'b'>>().toEqualTypeOf<'a' | 'b'>();

expectTypeOf<HeldValues<string, false, 'number'>['UiInput']>().toEqualTypeOf<number | null>();

expectTypeOf<HeldValues<string>['UiInput']>().toEqualTypeOf<string>();

const hostClass: HostClassFunction = ({ animate }) => animate;

hostClass({ animate: 'hover' });

// @ts-expect-error -- a host never moves just once
hostClass({ animate: 'once' });

expectTypeOf(dateParts('2026-12-25', {}, 'x')?.weekdayNumber).toEqualTypeOf<
    1 | 2 | 3 | 4 | 5 | 6 | 7 | undefined
>();

/* --- a host, by name, by tag and as a function --------------------------------------------------- */

/** The smallest wrapper. */
const Effect = asStub<WrapperComponent<{ position: 'top' | 'bottom' }, 'span'>>(drawNothing);

/** A component written as a function. */
const Word = (props: { word: string }) => <i>{props.word}</i>;

/** Right. */
export const hosts = () => [
    <Effect position="top" as="button" popovertarget="menu" commandfor="menu" command="close" />,
    <Effect position="top" as="button" interestfor="tip" />,
    <Effect position="top" as={Word} word="x" />,
    <UiFixture interestfor="tip" popovertarget="menu" />
];

/** One wrong thing each. */
export const wrongHosts = () => [
    // @ts-expect-error -- only a button opens a popover
    <Effect position="top" as="p" popovertarget="menu" />,
    // @ts-expect-error -- the function's own word is missing
    <Effect position="top" as={Word} />,
    // @ts-expect-error -- a word is no number
    <Effect position="top" as={Word} word={1} />
];

expectTypeOf(asStub<InstanceType<typeof Effect>>({}).$el).toEqualTypeOf<HTMLElement>();
