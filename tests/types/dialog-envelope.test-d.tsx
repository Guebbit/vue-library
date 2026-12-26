/**
 * The types of `UiDialogEnvelope` and `UiDialogEnvelopeOpener`: every right use compiles, every wrong
 * one is an error. Compiled by `npm run type-check`, never run. `v-model:open` is `UiDialog`'s:
 * `dialog.template.vue`.
 */
import { UiDialogEnvelope, UiDialogEnvelopeOpener } from '@guebbit/vue-ui';

/** A handler that takes the value of the button. */
const keep = (value: string): string => value;

/** Right. */
export const right = () => [
    <UiDialogEnvelope open={undefined} title="T" onClose={keep} onUpdate:open={() => {}} />,
    <UiDialogEnvelope label="L" role="alertdialog" formScope="all" onSubmit={() => {}} />,
    <UiDialogEnvelope title="T" size="lg" airmail confetti seal="M" vars={{ layer: 3 }} />,
    <UiDialogEnvelope title="T" image={{ src: '/a.svg', alt: 'A' }} color="primary" />,
    <UiDialogEnvelopeOpener commandfor="a" command="show-modal" seal="M" airmail />,
    <UiDialogEnvelopeOpener animate="hover" disabled vars={{ 'opener-width': '12em' }} />
];

/** One wrong thing each: the envelope. */
export const wrongEnvelope = () => [
    // @ts-expect-error -- it stands in the middle
    <UiDialogEnvelope title="T" placement="bottom" />,
    // @ts-expect-error -- css-ui draws three widths
    <UiDialogEnvelope title="T" size="xl" />,
    // @ts-expect-error -- a prop of its own
    <UiDialogEnvelope title="T" variant="airmail" />,
    // @ts-expect-error -- a letter holds no navigation
    <UiDialogEnvelope title="T" contentAs="nav" />,
    // @ts-expect-error -- the flap of the opener lifts
    <UiDialogEnvelope title="T" animate="hover" />,
    // @ts-expect-error -- a picture has an `alt`
    <UiDialogEnvelope title="T" image="/a.svg" />,
    // @ts-expect-error -- a picture has an `alt`
    <UiDialogEnvelope title="T" image={{ src: '/a.svg' }} />,
    // @ts-expect-error -- the seal is a text
    <UiDialogEnvelope title="T" seal={1} />,
    // @ts-expect-error -- the prop `seal` writes it, in quotes
    <UiDialogEnvelope title="T" vars={{ seal: 'M' }} />,
    // @ts-expect-error -- the width of the opener
    <UiDialogEnvelope title="T" vars={{ 'opener-width': '12em' }} />,
    // @ts-expect-error -- a role nobody declared
    <UiDialogEnvelope title="T" color="brand" />
];

/** One wrong thing each: the opener. */
export const wrongOpener = () => [
    // @ts-expect-error -- the flap lifts under the pointer only
    <UiDialogEnvelopeOpener animate="always" />,
    // @ts-expect-error -- it opens a dialog, it is no link
    <UiDialogEnvelopeOpener href="#" />,
    // @ts-expect-error -- it flies out with the letter
    <UiDialogEnvelopeOpener confetti />,
    // @ts-expect-error -- its width is `opener-width`
    <UiDialogEnvelopeOpener size="lg" />,
    // @ts-expect-error -- css-ui draws no waiting envelope
    <UiDialogEnvelopeOpener loading />,
    // @ts-expect-error -- the width of the letter
    <UiDialogEnvelopeOpener vars={{ width: '12em' }} />
];
