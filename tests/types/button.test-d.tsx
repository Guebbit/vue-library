/**
 * The types of `UiButton` and `UiButtonGroup`: every right use compiles, every wrong one is an
 * error. Compiled by `npm run type-check`, never run. Templates: `button.template.vue`.
 */
import { UiButton, UiButtonGroup, type UiButtonGroupProps } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiButton variant="tonal" size="md" shape="pill" animate="hover" color="primary" value={1} />,
    <UiButton href="/x" target="_blank" current />,
    <UiButton to={{ name: 'home' }} />,
    <UiButton
        popovertarget="menu"
        form="f"
        name="n"
        type="submit"
        onClick={(event) => event.clientX}
    />,
    <UiButton vars={{ 'main-color': '0 188 212', 'tonal-opacity': '12%', 'scale-x': 2 }} />,
    <UiButtonGroup label="G" modelValue={null} />,
    <UiButtonGroup label="G" id="g" vars={{ 'border-radius': '8px' }} />,
    <UiButtonGroup label="G" multiple modelValue={['a']} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the word is `outlined`
    <UiButton variant="outline" />,
    // @ts-expect-error -- the word is `md`
    <UiButton size="medium" />,
    // @ts-expect-error -- css-ui's Button has no `once`
    <UiButton animate="once" />,
    // @ts-expect-error -- a role nobody declared
    <UiButton color="brand" />,
    // @ts-expect-error -- css-ui derives the gap from the padding
    <UiButton vars={{ gap: '4px' }} />,
    // @ts-expect-error -- a colour is three numbers
    <UiButton vars={{ 'main-color': '#fff' }} />,
    // @ts-expect-error -- a share is a percentage
    <UiButton vars={{ 'tonal-opacity': 12 }} />,
    // @ts-expect-error -- a text or a number
    <UiButton value={{ id: 1 }} />,
    // @ts-expect-error -- no such type of button
    <UiButton type="link" />,
    // @ts-expect-error -- a group needs a name
    <UiButtonGroup />,
    // @ts-expect-error -- a list needs `multiple`
    <UiButtonGroup label="G" modelValue={['a']} />,
    // @ts-expect-error -- with `multiple` the value is a list
    <UiButtonGroup label="G" multiple modelValue="a" />,
    // @ts-expect-error -- the colour goes on each button
    <UiButtonGroup label="G" color="primary" />,
    // @ts-expect-error -- the group offers its corner alone
    <UiButtonGroup label="G" vars={{ padding: '4px' }} />
];

/** The event gives what the app holds, and never `null`. */
export const listener: UiButtonGroupProps<'left' | 'right'>['onUpdate:modelValue'] = (
    value: 'left' | 'right'
) => value;
