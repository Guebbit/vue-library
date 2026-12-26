/**
 * @module
 * One strip that is a link. A component of its own, because each one asks the router for itself.
 */
import {
    defineComponent,
    h,
    type PropType,
    shallowRef,
    type SlotsType,
    type VNodeChild
} from 'vue';
import {
    useMisuseCheck,
    useNameCheck,
    useNestedControlCheck,
    useRoot
} from '../../composables/index';
import { type To, uiClass, warn } from '../../internal/index';
import { parts } from './UiPanelStrips.options';

/** One `<a>` of the gallery. */
export const StripLink = defineComponent({
    name: 'StripLink',
    props: {
        href: { type: String, default: undefined },
        to: { type: [String, Object] as PropType<To> },
        current: { type: Boolean, default: undefined },
        active: { type: Boolean, default: false },
        disabled: { type: Boolean, default: false }
    },
    slots: Object as SlotsType<{ default?: (scope: { active: boolean }) => VNodeChild }>,
    setup(props, { slots }) {
        const element = shallowRef<HTMLElement | null>(null);

        const root = useRoot(props, { name: 'UiPanelStrips', tag: 'div', autoCurrent: true });

        useNameCheck('UiPanelStrips', element, root, { remedy: 'give the item a `title`' });

        useNestedControlCheck('UiPanelStrips', element, root);

        useMisuseCheck(() => {
            if (!root.value.isLink)
                warn(
                    'UiPanelStrips',
                    'an item without `href` or `to` is no link and cannot be reached with the keyboard.'
                );
        });

        return () => {
            const { tag, attrs, isCurrent } = root.value;
            return h(
                tag,
                {
                    ...attrs,
                    ref: element,
                    class: uiClass(parts.item, props.active && parts.active)
                },
                [slots.default?.({ active: props.active || isCurrent })]
            );
        };
    }
});
