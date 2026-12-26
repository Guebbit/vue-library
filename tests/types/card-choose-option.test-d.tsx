/**
 * The types of `UiCardChooseOption`: every right use compiles, every wrong one is an error. Compiled
 * by `npm run type-check`, never run. `v-model`: `card-choose-option.template.vue`.
 */
import { UiCardChooseOption, type UiCardChooseOptionProps } from '@guebbit/vue-ui';

const texts = [{ value: 'one', label: 'A' }];

const exact = [
    { value: 'a', label: 'A' },
    { value: 'b', label: 'B', note: 'x', disabled: true }
] as const;

const groups = [{ label: 'G', options: texts }];

/** Known only when the page runs. */
const isMultiple = texts.length > 1;

/** Listeners of an app, with a type of their own. */
const takeText = (value: string): string => value;

const takeNumber = (value: number): number => value;

/** Its props alone, as a wrapper declares them. */
export const props: UiCardChooseOptionProps = { options: texts, modelValue: 'one' };

/** Right. */
export const right = () => [
    <UiCardChooseOption options={texts} modelValue="one" />,
    <UiCardChooseOption options={exact} modelValue="a" />,
    <UiCardChooseOption options={groups} modelValue={null} />,
    <UiCardChooseOption options={texts} multiple modelValue={['one']} />,
    <UiCardChooseOption options={texts} itemLabel={({ value }) => value.toUpperCase()} />,
    <UiCardChooseOption
        options={[{ value: 1, label: 'A' }]}
        onUpdate:modelValue={(value) => value.toFixed(0)}
    />,
    <UiCardChooseOption
        options={texts}
        layout="grid"
        variant="outlined"
        elevation="flat"
        shape="rounded"
        animate="hover"
        active
        blurred
        headingLevel={2}
        border={[{ side: 'top', when: 'hover' }]}
        vars={{ 'inactive-color': '0 51 102', 'selected-opacity': 0.4 }}
        class="mine"
        id="x"
    />
];

/** Wrong. */
export const wrong = () => [
    // @ts-expect-error -- without options there is nothing to choose
    <UiCardChooseOption title="x" />,
    // @ts-expect-error -- a list needs `multiple`
    <UiCardChooseOption options={texts} modelValue={['one']} />,
    // @ts-expect-error -- `multiple` needs a list
    <UiCardChooseOption options={texts} multiple modelValue="one" />,
    // @ts-expect-error -- a number is no value of these
    <UiCardChooseOption options={texts} modelValue={1} />,
    // @ts-expect-error -- it sends a text
    <UiCardChooseOption options={texts} modelValue="one" onUpdate:modelValue={takeNumber} />,
    // @ts-expect-error -- it sends a text or a list: the app must know which
    <UiCardChooseOption options={texts} multiple={isMultiple} onUpdate:modelValue={takeText} />,
    // @ts-expect-error -- an option without a name
    <UiCardChooseOption options={[{ value: 'a' }]} />,
    // @ts-expect-error -- icons go in the slot
    <UiCardChooseOption options={[{ value: 'a', label: 'A', icon: 'x' }]} />,
    // @ts-expect-error -- a value is a text or a number
    <UiCardChooseOption options={[{ value: true, label: 'A' }]} />,
    // @ts-expect-error -- options and groups are not mixed
    <UiCardChooseOption options={[{ value: 'a', label: 'A' }, ...groups]} />,
    // @ts-expect-error -- the card has no fill
    <UiCardChooseOption options={texts} variant="filled" />,
    // @ts-expect-error -- css-ui has no such look
    <UiCardChooseOption options={texts} variant="tonal" />,
    // @ts-expect-error -- not a moment of this card
    <UiCardChooseOption options={texts} animate="once" />,
    // @ts-expect-error -- css-ui draws only large corners
    <UiCardChooseOption options={texts} shape="pill" />,
    // @ts-expect-error -- rows are the unset layout
    <UiCardChooseOption options={texts} layout="row" />,
    // @ts-expect-error -- there is no seventh level
    <UiCardChooseOption options={texts} headingLevel={7} />,
    // @ts-expect-error -- a border says when
    <UiCardChooseOption options={texts} border="top" />,
    // @ts-expect-error -- a card of buttons is no link
    <UiCardChooseOption options={texts} href="/x" />,
    // @ts-expect-error -- no role of this theme
    <UiCardChooseOption options={texts} color="brand" />,
    // @ts-expect-error -- private to css-ui
    <UiCardChooseOption options={texts} vars={{ edge: '1px' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiCardChooseOption options={texts} vars={{ 'inactive-color': '#036' }} />,
    // @ts-expect-error -- a share is a number from 0 to 1
    <UiCardChooseOption options={texts} vars={{ 'selected-opacity': '16%' }} />
];
