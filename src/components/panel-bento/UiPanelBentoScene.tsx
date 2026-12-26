/**
 * @module
 * css-ui's five small drawings for the media of a tile. They play once while the tile is engaged.
 */
import { defineComponent, type HTMLAttributes, type PropType } from 'vue';
import { useMisuseCheck } from '../../composables/index';
import {
    optionClasses,
    type OptionValue,
    type OwnProps,
    type PublicComponent,
    uiClass,
    warn
} from '../../internal/index';
import { options, parts } from './UiPanelBentoScene.options';

/** How many pieces css-ui moves in each drawing. */
const PIECES = { bars: 6, orbit: 3, chat: 3, line: 1, toggles: 3 } as const satisfies Record<
    OptionValue<typeof options, 'kind'>,
    number
>;

/** The drawing as declared: what the API tables read. */
export const UiPanelBentoSceneRaw = defineComponent({
    name: 'UiPanelBentoScene',
    props: {
        /**
         * Which of css-ui's five drawings. A decoration: never let it stand for real numbers. Put it
         * directly in the slot `media` of a tile.
         */
        kind: { type: String as PropType<OptionValue<typeof options, 'kind'>>, required: true },
        /**
         * How many bars, only with `kind="bars"`. Unset: 6.
         *
         * @docDefault 6
         */
        bars: { type: Number as PropType<5 | 6 | 7>, default: undefined }
    },
    setup(props) {
        useMisuseCheck(() => {
            if (props.bars && props.kind !== 'bars')
                warn('UiPanelBentoScene', '`bars` does nothing without `kind="bars"`.');
        });

        return () => {
            const own = props.kind === 'bars' ? props.bars : undefined;
            const count = own ?? PIECES[props.kind];
            return (
                <div class={uiClass(parts.root, optionClasses(options, props))}>
                    {Array.from({ length: count }, (_, index) => (
                        <i key={index} />
                    ))}
                </div>
            );
        };
    }
});

/** One of css-ui's drawings for a tile. */
export const UiPanelBentoScene = UiPanelBentoSceneRaw as unknown as PublicComponent<
    typeof UiPanelBentoSceneRaw,
    HTMLAttributes
>;

/** What `UiPanelBentoScene` takes beside the native attributes of its root. */
export type UiPanelBentoSceneProps = OwnProps<typeof UiPanelBentoSceneRaw>;
