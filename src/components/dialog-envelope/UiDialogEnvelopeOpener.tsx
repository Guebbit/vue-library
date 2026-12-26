/**
 * @module
 * css-ui's closed envelope: the button that opens a `UiDialogEnvelope`. It stands right before the
 * dialog, so that css-ui can take it off the page while the letter is out.
 */
import {
    type ButtonHTMLAttributes,
    defineComponent,
    h,
    mergeProps,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import { useButtonState, useColorCheck } from '../../composables/index';
import {
    type Color,
    type InvokerAttributes,
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    roleClass,
    takesWordsOf,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { sealText } from './seal-text';
import { ownVars } from './UiDialogEnvelope.options';
import { options, parts, vars } from './UiDialogEnvelopeOpener.options';

/** The closed envelope as declared: what the API tables read. */
export const UiDialogEnvelopeOpenerRaw = defineComponent({
    name: 'UiDialogEnvelopeOpener',
    props: {
        /**
         * One to three letters on the seal, a drawing nobody hears. Unset: a plain seal.
         */
        seal: { type: String, default: undefined },
        /** Pale paper with a striped border. */
        airmail: { type: Boolean, default: false },
        /**
         * `hover`: the flap lifts under the pointer and on keyboard focus. Unset: it stays down.
         */
        animate: {
            type: String as PropType<OptionValue<typeof options, 'animate'>>,
            default: undefined,
            validator: takesWordsOf(options.animate)
        },
        /** Cannot be used: it fades and the flap stays down. */
        disabled: { type: Boolean, default: false },
        /** The accessible name, for an envelope without words. Unset: the text is the name. */
        label: { type: String, default: undefined },
        /**
         * Colour role of the paper and the seal. Unset: a dark envelope, in the colour of the text.
         */
        color: { type: String as PropType<Color>, default: undefined },
        /**
         * css-ui's variables of this component, without their prefix. Unset: css-ui's values. They
         * are written on the opener itself.
         */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The address: `<strong>` for the first line, then plain text. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const state = useButtonState(props, element, { name: 'UiDialogEnvelopeOpener' });

        useColorCheck('UiDialogEnvelopeOpener', element, () => props.color);

        return () =>
            h(
                state.value.root.tag,
                {
                    ...state.value.root.attrs,
                    ...mergeProps(
                        varStyle(ownVars, { seal: sealText(props.seal) }),
                        varStyle(vars, props.vars)
                    ),
                    ref: element,
                    class: uiClass(
                        parts.root,
                        optionClasses(options, props),
                        roleClass(props.color)
                    )
                },
                [slots.default?.()]
            );
    }
});

/** css-ui's closed envelope. Name its dialog with `commandfor`, or open it with `@click`. */
export const UiDialogEnvelopeOpener = UiDialogEnvelopeOpenerRaw as unknown as PublicComponent<
    typeof UiDialogEnvelopeOpenerRaw,
    ButtonHTMLAttributes & InvokerAttributes
>;

/** What `UiDialogEnvelopeOpener` takes beside the native attributes of a `<button>`. */
export type UiDialogEnvelopeOpenerProps = OwnProps<typeof UiDialogEnvelopeOpenerRaw>;
