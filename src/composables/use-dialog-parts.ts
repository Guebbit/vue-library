/**
 * @module
 * What stands inside css-ui's dialogs: the heading, the cross, the content, the actions, and the
 * name they give the dialog. Shared by every component with a `<dialog>` root.
 */
import { h, type HTMLAttributes, mergeProps, type Ref, type VNodeChild } from 'vue';
import { uiClass } from '../internal/classes';
import { partId } from '../internal/ids';
import type { InvokerAttributes } from '../internal/links';
import { type HeadingLevel, headingTag } from '../internal/shared-props';
import { hasContent, orText } from '../internal/slot-class';
import { warn } from '../internal/warn';
import { useMisuseCheck } from './use-misuse-check';

/** The props it reads. A component declares them with these names. */
export interface DialogPartsProps {
    title?: string;
    headingLevel: HeadingLevel;
    label?: string;
    noClose?: boolean;
    closeLabel: string;
    formScope?: 'actions' | 'all';
    /** Unset is `div`. */
    contentAs?: 'div' | 'nav';
    contentAttrs?: HTMLAttributes;
}

/** The slots it draws. */
export interface DialogPartsSlots {
    title?: () => VNodeChild;
    default?: () => VNodeChild;
    actions?: () => VNodeChild;
}

/** What a component tells `useDialogParts` about itself. */
export interface DialogPartsSettings {
    /** The component's own list of parts. */
    parts: Readonly<Record<'header' | 'title' | 'close' | 'content' | 'footer', string>>;
    root: Readonly<Ref<HTMLDialogElement | null>>;
    /** The id on the root. */
    id: Readonly<Ref<string>>;
    /** Closes the dialog. */
    close: () => void;
}

/** One render of the parts. */
export interface DialogParts {
    /** `aria-labelledby`, or `aria-label`, or nothing. Spread it on the root. */
    naming: Readonly<{ 'aria-labelledby'?: string; 'aria-label'?: string }>;
    /**
     * Header, content and actions, each in its place: draw them with `inPlaces`. With `formScope="all"` the
     * component puts its `<form method="dialog">` around them.
     */
    inside: VNodeChild[];
}

/** The cross's own form reaches neither the app's `@submit` nor a form outside. */
const stopSubmit = (event: Event): void => {
    event.stopPropagation();
};

/**
 * Draws the parts, and warns about a dialog without a name and one inside a `<form>`.
 *
 * @param component - the component's Vue name
 * @param props - the component's props
 * @param slots - its slots
 * @param settings - what the parts need of the dialog
 * @returns call it in the render
 */
export const useDialogParts = (
    component: string,
    props: Readonly<DialogPartsProps>,
    slots: Readonly<DialogPartsSlots>,
    { parts, root, id, close }: DialogPartsSettings
): (() => DialogParts) => {
    useMisuseCheck(() => {
        const dialog = root.value;
        if (!dialog) return;
        // Read from the page, so an `aria-label` of the app counts.
        if (!dialog.hasAttribute('aria-labelledby') && !dialog.hasAttribute('aria-label'))
            warn(component, 'it has no name: set `title`, or `label` where no title is drawn.');
        if (dialog.parentElement?.closest('form'))
            warn(
                component,
                'put it outside the `<form>`: in server HTML the forms inside it are lost.'
            );
    });

    /**
     * For browsers without `command`; the others close it by themselves, and Chromium would warn
     * about a second closing. Goes when css-ui drops them.
     */
    const closeWithoutCommand = (): void => {
        if (!('command' in HTMLButtonElement.prototype)) close();
    };

    /**
     * The cross, which css-ui draws in an empty button. In a form of its own the browser closes the
     * dialog with it. Inside the form of `formScope="all"` it is no submit button, or Enter in a
     * field would press it.
     */
    const drawCross = (): VNodeChild => {
        const label = (props.closeLabel as string | null) ?? 'Close';
        const look = { class: uiClass(parts.close), 'aria-label': label };
        if (props.formScope !== 'all')
            return h('form', { method: 'dialog', onSubmit: stopSubmit }, [h('button', look)]);
        const command: InvokerAttributes = { commandfor: id.value, command: 'close' };
        return h('button', { type: 'button', ...look, ...command, onClick: closeWithoutCommand });
    };

    /** The actions, as a form of their own where the app asks for one. */
    const drawFooter = (actions: VNodeChild): VNodeChild => {
        const look = { key: 'footer', class: uiClass(parts.footer) };
        return props.formScope === 'actions'
            ? h('form', { ...look, method: 'dialog' }, [actions])
            : h('footer', look, [actions]);
    };

    return () => {
        const title = orText(slots.title?.(), props.title);
        const content = slots.default?.();
        const actions = slots.actions?.();
        const hasTitle = hasContent(title);
        const titleId = partId(id.value, 'title');

        const drawHeader = (): VNodeChild =>
            h('header', { key: 'header', class: uiClass(parts.header) }, [
                hasTitle &&
                    h(
                        headingTag(props.headingLevel, component),
                        { class: uiClass(parts.title), id: titleId },
                        [title]
                    ),
                !props.noClose && drawCross()
            ]);

        const nameByLabel = props.label?.trim() ? { 'aria-label': props.label } : {};

        return {
            naming: hasTitle ? { 'aria-labelledby': titleId } : nameByLabel,
            inside: [
                (hasTitle || !props.noClose) && drawHeader(),
                hasContent(content) &&
                    h(
                        props.contentAs ?? 'div',
                        mergeProps(
                            { key: 'content', class: uiClass(parts.content) },
                            { ...props.contentAttrs }
                        ),
                        [content]
                    ),
                hasContent(actions) && drawFooter(actions)
            ]
        };
    };
};
