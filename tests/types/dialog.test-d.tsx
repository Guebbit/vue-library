/**
 * The types of `UiDialog`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run. `v-model`: `dialog.template.vue`.
 */
import { UiDialog, type UiDialogProps } from '@guebbit/vue-ui';

/** A name that may not be there yet. */
const maybeLabel: UiDialogProps['label'] = undefined;

const takeEvent = (event: Event): void => {
    event.preventDefault();
};

/** Right. */
export const right = () => [
    <UiDialog title="T" id="x" role="alertdialog" aria-describedby="y" />,
    <UiDialog label={maybeLabel} open={undefined} onSubmit={takeEvent} onCancel={takeEvent} />,
    <UiDialog title="T" onClose={(value) => value.trim()} closedby="any" formScope="all" />,
    <UiDialog title="T" placement="bottom" size="lg" vars={{ 'overlay-opacity': 0.3 }} />,
    <UiDialog title="T" contentAs="nav" contentAttrs={{ 'aria-label': 'Main', class: 'x' }} />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the side where the text starts is `start`
    <UiDialog placement="left" />,
    // @ts-expect-error -- css-ui draws no sheet from above
    <UiDialog placement="top" />,
    // @ts-expect-error -- another width is the variable `width`
    <UiDialog size="xl" />,
    // @ts-expect-error -- the word is `formScope`
    <UiDialog form="actions" />,
    // @ts-expect-error -- the last row is `actions`
    <UiDialog formScope="footer" />,
    // @ts-expect-error -- the native word is `any`
    <UiDialog closedby="outside" />,
    // @ts-expect-error -- HTML has six levels
    <UiDialog headingLevel={7} />,
    // @ts-expect-error -- a role nobody declared
    <UiDialog color="brand" />,
    // @ts-expect-error -- not in the closed list of tags
    <UiDialog contentAs="section" />,
    // @ts-expect-error -- css-ui draws one look
    <UiDialog variant="tonal" />,
    // @ts-expect-error -- it opens by itself, there is no motion to ask for
    <UiDialog animate="hover" />,
    // @ts-expect-error -- `close` sends the button's value, not the native event
    <UiDialog onClose={takeEvent} />,
    // @ts-expect-error -- yes or no
    <UiDialog open="yes" />,
    // @ts-expect-error -- three numbers, no hex
    <UiDialog vars={{ 'main-color': '#fff' }} />,
    // @ts-expect-error -- css-ui's private variable
    <UiDialog vars={{ ground: '1 2 3' }} />
];
