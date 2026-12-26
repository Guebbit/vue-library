/**
 * @module
 * One root with several native controls in it, each in its label: what Segmented and Rating share.
 */
import {
    h,
    mergeProps,
    type Ref,
    type SetupContext,
    shallowRef,
    type VNode,
    type VNodeChild
} from 'vue';
import { useChoiceGroup, useColorCheck } from '../../composables/index';
import {
    type ChoiceOption,
    type Color,
    type InputStatus,
    roleClass,
    uiClass,
    type Vars,
    varStyle,
    type VarTable
} from '../../internal/index';

/** The props both have, with `multiple`, which only Segmented has. */
interface ChoiceBarProps {
    readonly label?: string;
    readonly name?: string;
    readonly form?: string;
    readonly required?: boolean;
    readonly color?: Color;
    readonly status?: InputStatus;
    readonly disabled?: boolean;
    readonly readonly?: boolean;
    readonly multiple?: boolean;
    readonly vars?: Vars<VarTable>;
}

/** What differs between the two. */
interface ChoiceBarSettings {
    /** The component's Vue name, for warnings. */
    name: string;
    /** The class of the root, and of each label in it. */
    parts: { root: string; item: string };
    /** The classes of its looks, from its own option table. */
    classes: (status: InputStatus | undefined) => readonly string[];
    /** The variables it offers. */
    vars: VarTable;
    /** What `useModel` returned. */
    model: Ref<unknown>;
    options: () => readonly ChoiceOption[];
}

/**
 * The setup of a row of native controls that share one value.
 *
 * @param props - the component's props
 * @param attrs - its attributes
 * @param settings - what is different between the two
 * @returns draws the row, with what stands after each control
 */
export const useChoiceBar = (
    props: ChoiceBarProps,
    attrs: SetupContext['attrs'],
    settings: ChoiceBarSettings
): ((draw: (option: ChoiceOption) => VNodeChild[]) => VNode) => {
    const { model, options, parts } = settings;

    const root = shallowRef<HTMLElement | null>(null);

    const choice = useChoiceGroup(props, attrs, {
        component: settings.name,
        model,
        group: root,
        options,
        // `Boolean`, because data that is not there yet gives `null`.
        isMultiple: () => Boolean(props.multiple),
        isFixed: () => Boolean(props.readonly)
    });

    useColorCheck(settings.name, root, () => props.color);

    /** One label with its native control. */
    const drawItem = (option: ChoiceOption, content: VNodeChild[]): VNode =>
        h('label', { key: option.value, class: uiClass(parts.item) }, [
            h('input', choice.inputAttrs(option)),
            content
        ]);

    return (draw) =>
        h(
            'div',
            mergeProps(
                {
                    ref: root,
                    class: uiClass(
                        parts.root,
                        settings.classes(choice.status()),
                        roleClass(props.color)
                    )
                },
                choice.attributes(),
                varStyle(settings.vars, props.vars)
            ),
            options().map((option) => drawItem(option, draw(option)))
        );
};
