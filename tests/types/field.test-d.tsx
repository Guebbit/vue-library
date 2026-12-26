/**
 * The types of `UiField`: every right use compiles, every wrong one is an error. Compiled by
 * `npm run type-check`, never run. Templates: `field.template.vue`.
 */
import { UiField } from '@guebbit/vue-ui';

/** Right. */
export const right = () => [
    <UiField label="Email" hint="h" error="" counter="1 / 2" required id="f" color="primary" />,
    <UiField label="Email" invalid={undefined} layout="stacked" />,
    <UiField label="Email" group class="mine" onClick={(event) => event.clientX} />,
    <UiField
        label="Email"
        vars={{ 'error-color': '255 0 0', 'float-color': '#f00', 'label-weight': 700 }}
        v-slots={{ default: ({ control }) => <input {...control} />, hint: () => 'Help' }}
    />
];

/** One wrong thing each. */
export const wrong = () => [
    // @ts-expect-error -- the label is missing
    <UiField />,
    // @ts-expect-error -- no such layout
    <UiField label="a" layout="side" />,
    // @ts-expect-error -- the word is `hint`
    <UiField label="a" help="x" />,
    // @ts-expect-error -- the error is a text; the state alone is `invalid`
    <UiField label="a" error={true} />,
    // @ts-expect-error -- no error is `undefined`, or an empty text
    <UiField label="a" error={null} />,
    // @ts-expect-error -- the counter is a text
    <UiField label="a" counter={3} />,
    // @ts-expect-error -- a colour is three numbers
    <UiField label="a" vars={{ 'error-color': '#f00' }} />,
    // @ts-expect-error -- a role nobody declared
    <UiField label="a" color="brand" />
];
