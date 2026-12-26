/**
 * @module
 * `@guebbit/vue-ui/jsx-slots`: types only. With it, what a TSX file writes between the tags of a
 * component is checked against that component's slots: an unknown slot name is an error.
 *
 * It changes how the whole app's TSX is typed, so an app asks for it by importing it once.
 */
import 'vue/jsx-runtime';

declare module 'vue/jsx-runtime' {
    // eslint-disable-next-line @typescript-eslint/no-namespace -- Vue's own declaration is a namespace: only one can add to it.
    namespace JSX {
        /** The prop whose type the children are checked against. */
        interface ElementChildrenAttribute {
            /** Every component of the library declares it. */
            'v-slots': unknown;
        }
    }
}
