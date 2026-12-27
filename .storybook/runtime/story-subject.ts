/**
 * @module
 * The component under test, with the content of its slots compiled from the texts of the controls.
 * Storybook makes `vue` the build with the compiler.
 */
import {
    compile,
    type Component,
    type ComponentPublicInstance,
    defineComponent,
    h,
    isVNode,
    onErrorCaptured,
    type PropType,
    shallowReactive,
    type VNode,
    type VNodeChild
} from 'vue';

/** The pictures of the examples, `/art/…`, where the site does not lie at the root of its address. */
const withBase = (text: string): string =>
    text.replaceAll(/(?<=["'(])\/(?=art\/)/g, () => import.meta.env.BASE_URL);

/** What stands in a slot, drawn with what the slot gives. */
type Content = (given: Record<string, unknown>) => VNodeChild;

/** A text and what Vue made of it. */
const compiled = new Map<string, Content>();

/** What a text draws that cannot be drawn. A `<span>` may stand in any slot. */
const drawFault = (fault: string): VNode =>
    h('span', { class: 'slot-fault' }, `This slot cannot be drawn. ${fault}`);

const wordsOf = (error: unknown): string =>
    error instanceof Error ? `${error.name}: ${error.message}` : String(error);

/** Compiles a text. The first fault says where the others come from. */
const compileText = (text: string): Content => {
    const faults: string[] = [];
    // Vue types it as the `render` of a component; called by itself it takes the scope and a cache.
    const render: (scope: object, cache: unknown[]) => VNodeChild = compile(withBase(text), {
        whitespace: 'preserve',
        onError: ({ message }) => faults.push(message)
    });
    if (faults.length > 0) return () => drawFault(faults[0]);
    // A slot gives its nodes, not a component around them: some components look at their content.
    return (given) => render({ ...given }, []);
};

/** What a text draws. No fault in it leaves this function: it is drawn. */
const contentOf = (text: string): Content => {
    const known = compiled.get(text);
    if (known) return known;
    let content: Content;
    try {
        const draw = compileText(text);
        content = (given) => {
            try {
                return draw(given);
            } catch (error) {
                return drawFault(wordsOf(error));
            }
        };
    } catch (error) {
        // Vue reports a fault in html, but the browser itself stops at a wrong expression.
        content = () => drawFault(wordsOf(error));
    }
    compiled.set(text, content);
    return content;
};

/** What is read of a component instance. Vue 3.6 types a parent wider than 3.5 does. */
interface Place {
    vnode?: VNode;
    parent: Place | null;
}

/** Whether a node is another one, or stands in it. */
const holds = (nodes: VNodeChild, wanted: VNode | undefined): boolean =>
    Array.isArray(nodes)
        ? nodes.some((node) => holds(node, wanted))
        : isVNode(nodes) &&
          (nodes === wanted || (Array.isArray(nodes.children) && holds(nodes.children, wanted)));

/**
 * Draws `of` with the attributes it is given. A text with a fault says so in its own slot, and the
 * component lives on: without that Storybook shows a page of its own, and an open dialog is dead.
 */
export const StorySubject = defineComponent({
    name: 'StorySubject',
    inheritAttrs: false,
    props: {
        /** The component. */
        of: { type: [Object, Function] as PropType<Component>, required: true },
        /** Slot, then the text of its control. */
        texts: { type: Object as PropType<Record<string, string>>, required: true }
    },
    setup(props, { attrs }) {
        /** What each slot has drawn last. */
        const drawn = new Map<string, VNodeChild>();

        /** The texts a component inside them could not be drawn with, and why. */
        const faults = shallowReactive(new Map<string, string>());

        /** The slot in which a component stands. */
        const slotAround = (inner: ComponentPublicInstance | null): string | undefined => {
            for (let at: Place | null | undefined = inner?.$; at; at = at.parent)
                for (const [name, nodes] of drawn) if (holds(nodes, at.vnode)) return name;
            return undefined;
        };

        onErrorCaptured((error, inner) => {
            const slot = slotAround(inner);
            // Not from a text: a fault of the component itself is Storybook's to show.
            if (slot === undefined) return undefined;
            faults.set(props.texts[slot], wordsOf(error));
            return false;
        });

        const draw = (name: string, text: string, given: Record<string, unknown>): VNodeChild => {
            const fault = faults.get(text);
            const nodes = fault === undefined ? contentOf(text)(given) : drawFault(fault);
            drawn.set(name, nodes);
            return nodes;
        };

        return () =>
            h(
                props.of,
                attrs,
                Object.fromEntries(
                    Object.entries(props.texts)
                        .filter(([, text]) => text.trim() !== '')
                        .map(([name, text]) => [
                            name,
                            (given: Record<string, unknown>) => [draw(name, text, given)]
                        ])
                )
            );
    }
});
