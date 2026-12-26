/**
 * @module
 * The theme the site wears now, for the notice of every page and for the editor. It changes in the
 * browser alone: the server always draws our own. Every page loads this file: it knows a theme by its
 * line, and what the line says only the editor reads (`model.ts`).
 *
 * One rule for presets, resets and links: they lie over the reader's own theme, and never take its
 * place. Only a changed colour makes an own one, or "Keep it".
 */
import { computed, ref, shallowRef } from 'vue';
import {
    LINK_START,
    type Look,
    readKept,
    readStart,
    readStore,
    wearTheme,
    writeStore
} from './worn';

const look = shallowRef<Look>({});

/** The line of the theme on the page; `undefined` is the site's own. */
export const line = computed(() => look.value.line);

/** The look "Undo" brings back, one step. */
const previous = shallowRef<Look>();

/** Whether there is a step to undo. */
export const canUndo = computed(() => previous.value !== undefined);

/** The own theme that "Back to mine" brings: the one under this, or the one this took the place of. */
const waiting = computed(() => {
    const { line: worn, own, replaced } = look.value;
    return own && own !== worn ? own : replaced;
});

/** Whether there is one, and no link's theme over it: the notice speaks for that. */
export const canGoBack = computed(() => waiting.value !== undefined && !look.value.isLinked);

/** Whether the store and the address have been read. Until then `line` is only ours. */
export const isAwake = ref(false);

/** The store as this tab has last seen it. */
let seen: string | undefined;

/** Reads the store and the address, once they can be read. */
export const wake = (): void => {
    if (isAwake.value) return;
    seen = readStore();
    look.value = readStart();
    isAwake.value = true;
};

/**
 * Takes over what another tab has kept. A link's theme stays on: it is in no store. "Undo" goes: it
 * would bring an older theme over the newer one.
 */
export const followStore = (): void => {
    const now = readStore();
    if (now === undefined || now === seen) return;
    seen = now;
    const kept = readKept(now);
    const { line: worn, isLinked, replaced } = look.value;
    look.value = {
        ...kept,
        ...(isLinked && { line: worn, isLinked, under: kept.line }),
        replaced: replaced === kept.own ? undefined : replaced
    };
    previous.value = undefined;
    wearTheme(look.value);
};

/**
 * Puts a look on the site and keeps it.
 *
 * @param next - the look
 * @param hasUndo - offers the way back to the present one
 * @returns whether the browser kept it
 */
const put = (next: Look, hasUndo = false): boolean => {
    previous.value = hasUndo ? look.value : undefined;
    look.value = next;
    wearTheme(next);
    // The link has done its work: left there it would come back with the next visit of the page.
    if (location.hash.startsWith(LINK_START))
        history.replaceState(history.state, '', location.pathname + location.search);
    // A link's theme, back by "Undo", is not kept: what lies under it is.
    const { line: worn, own, isLinked, under } = next;
    const isKept = writeStore({ line: isLinked ? under : worn, own });
    seen = readStore();
    return isKept;
};

/** A link that is opened in a page which is already there: no script of the head runs then. */
export const followLink = (): void => {
    const start = readStart();
    if (!start.isLinked) return;
    look.value = { ...start, replaced: look.value.replaced };
    previous.value = undefined;
    wearTheme(look.value);
};

/**
 * Lays a theme over the reader's own.
 *
 * @param next - its line; `undefined` is the site's own colours
 */
export const wearOver = (next: string | undefined): boolean => {
    followStore();
    const { line: worn, own, isLinked, replaced } = look.value;
    // Pressed twice it stays one step for "Undo".
    return (next === worn && !isLinked) || put({ line: next, own, replaced }, true);
};

/**
 * Makes a theme the reader's own: a colour was changed, on what the store holds now (`followStore`).
 * The own one before it, where that was not the one on the page, can come back until the page is left.
 *
 * @param next - its line; `undefined` is no theme but the site's own colours again
 */
export const makeOwn = (next: string | undefined): boolean => {
    const { line: worn, own, replaced } = look.value;
    const before = own && own !== worn ? own : replaced;
    return put({ line: next, own: next, replaced: before === next ? undefined : before });
};

/** Keeps the theme of a link, and gives up the reader's own. */
export const keepLink = (): boolean => put({ line: line.value, own: line.value });

/** Brings the reader's own theme back. */
export const goBack = (): boolean => {
    followStore();
    const { replaced } = look.value;
    const back = waiting.value;
    return put({ line: back, own: back, replaced: back === replaced ? undefined : replaced }, true);
};

/** Takes off the theme of a link: what the browser keeps is worn again. */
export const leaveLink = (): boolean => {
    followStore();
    const { under, own, replaced } = look.value;
    return put({ line: under, own, replaced }, true);
};

/** Forgets the reader's own theme, and keeps what lies over it. */
export const giveUpOwn = (): boolean => put({ line: line.value });

/** Brings the look before the last press back. */
export const undo = (): boolean => {
    followStore();
    return !previous.value || put(previous.value);
};

/** The address that brings a theme to somebody else. */
export const linkTo = (shared: string): string =>
    `${location.origin}${location.pathname}${LINK_START}${shared}`;
