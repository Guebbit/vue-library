/**
 * @module
 * The behaviour of native ticks that show a held value: checkboxes and radios, one or many.
 * The browser changes a tick by itself, so after every change the tick is made equal to the value.
 */
import { nextTick, onUpdated, type Ref, watch } from 'vue';
import type { ChoiceValue } from '../internal/index';

/** One native checkbox or radio, with what it stands for. */
export interface ChoiceMember {
    input: HTMLInputElement;
    /** What it is worth. Unset: a box that is only ticked or not. */
    value?: ChoiceValue;
    /** Read-only: a tick found on it at mount is put back, not sent. */
    isFixed?: boolean;
}

/** How a held value and a tick belong together. */
export interface ChoiceRule {
    isTicked: (held: unknown, value?: ChoiceValue) => boolean;
    /** The value to send when a control was ticked or unticked. */
    next: (held: unknown, value: ChoiceValue | undefined, ticked: boolean) => unknown;
}

/** A new list with the value last, or without it. Never the app's own list. */
const toggle = (
    held: readonly unknown[],
    value: ChoiceValue | undefined,
    ticked: boolean
): readonly unknown[] => {
    if (value === undefined) return held;
    const others = held.filter((item) => item !== value);
    return ticked ? [...others, value] : others;
};

/** One of many: radios. */
export const oneRule: ChoiceRule = {
    /**
     *
     */
    isTicked: (held, value) => value !== undefined && held === value,
    /**
     *
     */
    next: (held, value) => value ?? held
};

/** Several of many: always a list. */
export const severalRule: ChoiceRule = {
    /**
     *
     */
    isTicked: (held, value) => value !== undefined && Array.isArray(held) && held.includes(value),
    /**
     *
     */
    next: (held, value, ticked) => toggle(Array.isArray(held) ? held : [], value, ticked)
};

/** A box: yes or no, or its place in a list when a list is held. */
export const boxRule: ChoiceRule = {
    /**
     *
     */
    isTicked: (held, value) =>
        Array.isArray(held) ? severalRule.isTicked(held, value) : held === true,
    /**
     *
     */
    next: (held, value, ticked) => (Array.isArray(held) ? toggle(held, value, ticked) : ticked)
};

/** What `useChoiceControl` needs to know. */
export interface ChoiceSettings {
    /** What `useModel` returned. */
    model: Ref<unknown>;
    /** The native controls as they are now. It reads template refs, so a late control is seen. */
    members: () => readonly ChoiceMember[];
    rule: () => ChoiceRule;
    /** `false` for a lone radio nobody bound: only the browser knows its tick. Unset: held. */
    isHeld?: () => boolean;
}

/** What it gives back. */
export interface ChoiceControl {
    /** Whether a control with this value is ticked, for the render. */
    isTicked: (value?: ChoiceValue) => boolean;
    /** The listeners of one native control. A read-only one refuses pointer, label, Space and arrows. */
    listeners: (
        value?: ChoiceValue,
        isFixed?: boolean
    ) => { onClick: (event: MouseEvent) => void; onChange: (event: Event) => Promise<void> };
    /** Puts a held value into every control, as tick and as first tick: what `useFormReset` asks for. */
    write: (held: unknown) => void;
}

/** Ticks found at mount are sent one after the other: two boxes of one list would lose the first. */
let turn = Promise.resolve();

/** The radio of the same name and form that shows the held value, perhaps of another component. */
const chosenBeside = (input: HTMLInputElement): HTMLInputElement | undefined => {
    const place = input.getRootNode() as ParentNode;
    return [...place.querySelectorAll<HTMLInputElement>('input[type="radio"]')].find(
        (radio) => radio.name === input.name && radio.form === input.form && radio.defaultChecked
    );
};

/**
 * Keeps native ticks and a held value equal. A press sends the new value; if the app refuses it,
 * the tick goes back. A tick made before the page woke up is taken over and sent. A control that
 * appears later gets its tick, and the value of that moment as its first one. Rows of a list may
 * take the names of their neighbours, and the browser then unticks a radio: its tick comes back.
 *
 * Call it once per held value, in the component that calls `useModel`.
 *
 * @example
 * const { isTicked, listeners, write } = useChoiceControl({
 *     model,
 *     members: () => (control.value ? [{ input: control.value }] : []),
 *     rule: () => boxRule
 * });
 * useFormReset(() => control.value, model, write);
 * <input ref={control} type="checkbox" checked={isTicked()} {...listeners()} />
 */
export const useChoiceControl = ({
    model,
    members,
    rule,
    isHeld = () => true
}: ChoiceSettings): ChoiceControl => {
    const isTicked = (value?: ChoiceValue): boolean => rule().isTicked(model.value, value);

    const write = (held: unknown): void => {
        for (const { input, value } of members()) {
            const ticked = rule().isTicked(held, value);
            input.defaultChecked = ticked;
            input.checked = ticked;
        }
    };

    const send = ({ input, value }: ChoiceMember): void => {
        model.value = rule().next(model.value, value, input.checked);
    };

    /** After the app has answered: the ticks show what it holds. */
    const settle = async (): Promise<void> => {
        await nextTick();
        if (isHeld()) write(model.value);
    };

    /** Controls that have told a press by themselves: there is nothing left to find on them. */
    const told = new WeakSet<HTMLInputElement>();

    /** The name each control had, once the tick found on it at mount has been taken over. */
    const names = new WeakMap<HTMLInputElement, string>();

    /** Sends the ticks found on new controls. */
    const adopt = async (fresh: readonly HTMLInputElement[]): Promise<void> => {
        for (const member of members()) {
            const { input, value, isFixed } = member;
            const isFound = fresh.includes(input) && !told.has(input);
            const isOpen = !isFixed && !input.matches(':disabled');
            // A radio that is off says nothing: another one of its name was chosen.
            const isSaying = input.checked || input.type === 'checkbox';
            if (!isFound || !isOpen || !isSaying || input.checked === isTicked(value)) continue;
            send(member);
            // The next one starts from what the app made of this one.
            await nextTick();
        }
    };

    watch(
        () => members().map(({ input }) => input),
        async (now, before) => {
            const fresh = now.filter((input) => !before.includes(input));
            if (fresh.length === 0) return;
            const take = () => adopt(fresh);
            // Both, or an error in one app's listener would stop all that wait.
            turn = turn.then(take, take);
            await nextTick();
            // Once all that wait have sent: one radio unticks the others.
            await turn.finally(settle);
            for (const input of fresh) names.set(input, input.name);
        },
        { flush: 'post' }
    );

    // Two groups share a name for a moment when named rows move, and the browser unticks one of
    // the radios. Vue saw no change of `checked`. By now each has its own name again. Only after a
    // new name: an update in the middle of a press would take the user's tick away.
    onUpdated(() => {
        if (!isHeld()) return;
        for (const { input, value } of members()) {
            const before = names.get(input);
            if (before === undefined || before === input.name) continue;
            names.set(input, input.name);
            input.checked = isTicked(value);
        }
    });

    return {
        isTicked,
        write,
        listeners: (value, isFixed = false) => ({
            onClick: (event) => {
                if (isFixed) event.preventDefault();
            },
            onChange: async (event) => {
                const input = event.currentTarget as HTMLInputElement;
                told.add(input);
                send({ input, value });
                await settle();
                if (input.type !== 'radio' || input.checked) return;
                // Refused: the browser had already unticked the radio that is still held.
                const chosen = chosenBeside(input);
                if (chosen) chosen.checked = true;
            }
        })
    };
};
