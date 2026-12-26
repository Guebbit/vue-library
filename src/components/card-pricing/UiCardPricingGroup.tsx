/**
 * @module
 * css-ui's row of plans: names, prices, lists and buttons of its cards stand level.
 */
import {
    defineComponent,
    h,
    type HTMLAttributes,
    type PropType,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    type OwnProps,
    type PublicComponent,
    uiClass,
    type Vars,
    varStyle
} from '../../internal/index';
import { parts, vars } from './UiCardPricingGroup.options';

/** The row as declared: what the API tables read. */
export const UiCardPricingGroupRaw = defineComponent({
    name: 'UiCardPricingGroup',
    props: {
        /** css-ui's variables of this component, without their prefix. Unset: css-ui's values. */
        vars: { type: Object as PropType<Vars<typeof vars>>, default: undefined }
    },
    slots: Object as SlotsType<{
        /** The plans, as direct children, by hand or with `v-for`. */
        default?: () => VNodeChild;
    }>,
    setup(props, { slots }) {
        // css-ui lines up the direct children, so nothing stands between.
        return () =>
            h('div', { ...varStyle(vars, props.vars), class: uiClass(parts.root) }, [
                slots.default?.()
            ]);
    }
});

/** css-ui's row of plans. */
export const UiCardPricingGroup = UiCardPricingGroupRaw as unknown as PublicComponent<
    typeof UiCardPricingGroupRaw,
    HTMLAttributes
>;

/** What `UiCardPricingGroup` takes beside the native attributes of its root. */
export type UiCardPricingGroupProps = OwnProps<typeof UiCardPricingGroupRaw>;
