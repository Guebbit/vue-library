/**
 * @module
 * The title row of css-ui's two disclosures. It makes up for what a `<summary>` lacks: a native
 * `disabled`.
 */
import { h, type VNode, type VNodeChild } from 'vue';
import { uiClass } from '../internal/classes';
import { hasContent, orText } from '../internal/slot-class';
import { warn } from '../internal/warn';
import { useMisuseCheck } from './use-misuse-check';

/** The props it reads. A component declares them with these names. */
export interface SummaryRowProps {
    label?: string;
    disabled?: boolean;
}

/** The slot it draws. */
export interface SummaryRowSlots {
    label?: () => VNodeChild;
}

/**
 * Draws the row, and warns while nothing names it.
 *
 * @param component - the component's Vue name
 * @param props - the component's props
 * @param slots - its slots
 * @param className - the class of the row, from the component's own parts
 * @returns call it in the render
 */
export const useSummaryRow = (
    component: string,
    props: Readonly<SummaryRowProps>,
    slots: Readonly<SummaryRowSlots>,
    className: string
): (() => VNode) => {
    /** Whether the last render drew something in the row. */
    let hasLabel = true;

    useMisuseCheck(() => {
        if (!hasLabel)
            warn(
                component,
                'needs `label` or the slot `label`: without it the title row has no name.'
            );
    });

    /** Also stops Enter, Space and `click()`. */
    const onClick = (event: MouseEvent): void => {
        if (props.disabled) event.preventDefault();
    };

    return () => {
        const label = orText(slots.label?.(), props.label);
        hasLabel = hasContent(label);
        return h(
            'summary',
            {
                class: uiClass(className),
                ...(props.disabled && { tabindex: -1, 'aria-disabled': 'true' }),
                onClick
            },
            [label]
        );
    };
};
