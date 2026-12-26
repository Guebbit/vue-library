/**
 * The types of `UiInput` and `UiInputTextarea`: every right use compiles, every wrong one is an
 * error. Compiled by `npm run type-check`, never run. `v-model`: `input.template.vue`.
 */
import { UiInput, type UiInputProps, UiInputTextarea } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiInput modelValue="a" variant="outlined" size="sm" shape="pill" animate="hover" />,
    <UiInput type="number" modelValue={null} min={1} htmlSize={8} prefix="€" />,
    <UiInput type="date" modelValue="2027-03-14" status="error" color="primary" />,
    <UiInput name="n" form="f" required autocomplete="email" onInput={(event) => event.type} />,
    <UiInput vars={{ 'tonal-opacity': '20%', 'main-color': '0 188 212' }} />,
    <UiInputTextarea modelValue="a" maxlength={140} vars={{ 'textarea-rows': 5 }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- a checkbox is another component
    <UiInput type="checkbox" />,
    // @ts-expect-error -- the value is `modelValue`
    <UiInput value="x" />,
    // @ts-expect-error -- a text control has nothing to tick
    <UiInput checked />,
    // @ts-expect-error -- a number is held as a number
    <UiInput type="number" modelValue="5" />,
    // @ts-expect-error -- an emptied number is null. A template says so for `ref(5)` with `strictTemplates` alone
    <UiInput type="number" modelValue={5} onUpdate:modelValue={(value: number) => value} />,
    // @ts-expect-error -- a text is held as text
    <UiInput modelValue={5} />,
    // @ts-expect-error -- the word is `outlined`
    <UiInput variant="outline" />,
    // @ts-expect-error -- the word is `md`
    <UiInput size="medium" />,
    // @ts-expect-error -- the native width is `htmlSize`
    <UiInput size={8} />,
    // @ts-expect-error -- a number
    <UiInput htmlSize="8" />,
    // @ts-expect-error -- css-ui has no round input
    <UiInput shape="circular" />,
    // @ts-expect-error -- css-ui's Input has no `once`
    <UiInput animate="once" />,
    // @ts-expect-error -- css-ui draws two states
    <UiInput status="warning" />,
    // @ts-expect-error -- css-ui sets it, for reading only
    <UiInput vars={{ edge: '1px' }} />,
    // @ts-expect-error -- the rows are the textarea's
    <UiInput vars={{ 'textarea-rows': 5 }} />,
    // @ts-expect-error -- a share is a percentage
    <UiInput vars={{ 'tonal-opacity': 0.2 }} />,
    // @ts-expect-error -- a role nobody declared
    <UiInput color="brand" />,
    // @ts-expect-error -- a textarea has no type
    <UiInputTextarea type="text" />,
    // @ts-expect-error -- css-ui sets the height: `vars`
    <UiInputTextarea rows={5} />,
    // @ts-expect-error -- css-ui sets the width
    <UiInputTextarea cols={5} />,
    // @ts-expect-error -- a textarea has no native `size`
    <UiInputTextarea htmlSize={8} />
];

/** The event gives what the type holds. */
export const listener: UiInputProps<'number'>['onUpdate:modelValue'] = (value: number | null) =>
    value;
