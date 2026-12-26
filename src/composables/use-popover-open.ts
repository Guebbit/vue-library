/**
 * @module
 * `open` of a native popover. The browser shows it over everything, closes it with Escape, by a
 * click outside or when another one opens, and gives the focus back. This tells the app, gives a box
 * that code opens the button it stands at, and keeps a tooltip from closing the others.
 */
import {
    type HTMLAttributes,
    onActivated,
    onBeforeUnmount,
    onDeactivated,
    onMounted,
    type Ref,
    shallowRef,
    useAttrs,
    watch
} from 'vue';
import { warn } from '../internal/warn';
import { createFocusMemory, focusOpener } from './focus-memory';
import { findPopoverButton, isFocusLost } from './popover-buttons';
import { canOpenPopover, isPopoverOpen } from './popover-state';
import { useMisuseCheck } from './use-misuse-check';
import { useOpenModel } from './use-open-model';
import { usePopoverInterest } from './use-popover-interest';
import { useSinglePress } from './use-single-press';
import { knowsHint, useTooltipClosing } from './use-tooltip-closing';

/** The native attributes of a popover root: second argument of `PublicComponent`. */
export type PopoverAttributes = HTMLAttributes & { popover?: 'auto' | 'manual' | 'hint' };

/**
 * Third argument of `PublicComponent`: its button names the `id`, so a popover has one. A box that
 * is always in the page needs none.
 */
export type PopoverRule = { inPage: true; id?: string } | { inPage?: false; id: string };

/** The props it reads. A component declares them with these names. */
export interface PopoverOpenProps {
    open?: boolean;
    id?: string;
    inPage?: boolean;
    tooltip?: boolean;
}

/** The listeners of the root. */
export interface PopoverListeners {
    onBeforetoggle: (event: ToggleEvent) => void;
    onToggle: (event: ToggleEvent) => void;
    onFocusin: (event: FocusEvent) => void;
}

/** What `usePopoverOpen` gives back: for the root, unless the box is `inPage`. */
export interface PopoverOpen {
    listeners: PopoverListeners;
    /** The attribute `popover`: empty, but for a tooltip once the browser is there to be asked. */
    kind: Readonly<Ref<PopoverKind>>;
}

type PopoverKind = '' | 'hint' | 'manual';

/**
 * Ties `open` to the root, which has the attribute `popover`.
 *
 * Where the browser has no popover (jsdom, Firefox before 125) nothing opens and nothing throws: the
 * box stays in its place in the page.
 *
 * @param component - the component's Vue name
 * @param props - the component's props
 * @param root - the element that opens, as a template ref
 *
 * @example
 * const { listeners, kind } = usePopoverOpen('UiPopover', props, root);
 * return () => (
 *     <div {...(!props.inPage && { popover: kind.value, ...listeners })} ref={root} id={props.id}>
 * );
 */
export const usePopoverOpen = (
    component: string,
    props: Readonly<PopoverOpenProps>,
    root: Readonly<Ref<HTMLElement | null>>
): PopoverOpen => {
    const attrs = useAttrs();

    const memory = createFocusMemory();

    /** What had the focus when it opened. Set only while it is open. */
    let opener: Element | null = null;

    /** The root while it can open: not in jsdom, nor in an old browser, nor without the attribute. */
    const findBox = (): HTMLElement | undefined => {
        const box = root.value;
        return canOpenPopover(box) && box.hasAttribute('popover') ? box : undefined;
    };

    const isOpen = (): boolean => isPopoverOpen(root.value);

    const show = (box: HTMLElement): void => {
        const source = findPopoverButton(box);
        if (!source) {
            const id = props.id ?? 'its id';
            warn(
                component,
                `no button names it, so it has no place to stand: give its button \`popovertarget="${id}"\`, or, if your own code opens it, \`commandfor="${id}" command="--open"\` and \`:aria-expanded\`.`
            );
        }
        box.showPopover({ source });
    };

    /** It held the focus as it began to close. */
    let hadFocus = false;

    /**
     * The browser gives the focus back for the outermost box only. From an inner one it is lost, in
     * Chromium a moment after the event.
     */
    const giveFocusBack = (): void => {
        const box = findBox();
        if (box && isFocusLost()) findPopoverButton(box)?.focus({ preventScroll: true });
    };

    const kind = shallowRef<PopoverKind>('');

    /**
     * An empty `popover` closes every other one as it opens, also the menu of a tooltip's own button.
     * Not while it is open: the browser closes a box whose attribute changes.
     */
    const setKind = (): void => {
        const box = findBox();
        if (!box || isOpen()) return;
        const other = knowsHint() ? 'hint' : 'manual';
        kind.value = props.tooltip && attrs.popover === undefined ? other : '';
        // At once: the model may open it before the next render.
        if (attrs.popover === undefined) box.setAttribute('popover', kind.value);
    };

    onMounted(setKind);

    watch([() => props.tooltip, () => props.inPage], setKind, { flush: 'post' });

    // Before the model, which may open it as it is mounted.
    useTooltipClosing(root, () => kind.value === 'manual');

    useSinglePress(root, () => kind.value === 'hint');

    const { read, write } = useOpenModel(props, {
        // HTML cannot say "a popover, open": it opens after mount.
        drawn: false,
        isOpen,
        setOpen: (open, isRefusal) => {
            const box = findBox();
            // `showPopover` would throw.
            if (!box?.isConnected) return;
            if (open) show(box);
            else box.hidePopover();
            if (open && isRefusal) memory.giveBack();
        }
    });

    usePopoverInterest(root);

    useMisuseCheck(() => {
        if (props.inPage && (props.open ?? undefined) !== undefined)
            warn(component, 'with `inPage` it is always there: leave out `open`.');
    });

    onActivated(write);

    onDeactivated(() => {
        // Out of the page already: the browser closed it without an event, and the focus is lost.
        read();
        focusOpener(opener);
        opener = null;
    });

    onBeforeUnmount(() => {
        // Still in the page: the browser gives the focus back.
        if (isOpen()) root.value?.hidePopover();
    });

    return {
        listeners: {
            onBeforetoggle: ({ target, newState }) => {
                const box = root.value;
                if (!box || target !== box) return;
                const { activeElement } = document;
                hadFocus = newState === 'closed' && box.contains(activeElement);
                if (newState === 'open') memory.forget();
                else memory.keep(box);
                opener = newState === 'open' ? activeElement : null;
            },
            onToggle: ({ newState }) => {
                read();
                setKind();
                if (newState === 'closed' && hadFocus) giveFocusBack();
            },
            onFocusin: memory.note
        },
        kind
    };
};
