/**
 * @module
 * The reader's theme on this site: where it is kept, and how the page puts it on. The script in the
 * head of every page is built from this file (`scripts/docs/head-script.ts`), so it knows no Vue, and
 * of a theme only its line.
 */
import { isThemeLine, siteCssOf } from './line.ts';

/** The name in the browser's store. */
const KEY = 'vue-ui-theme';

/** The id of the `<style>` with the colours. */
const STYLE_ID = 'reader-theme';

/** Before the line of a theme, in an address. */
export const LINK_START = '#theme=';

/** Stands in the store for "none". */
const NONE = '-';

/** What the browser keeps. */
export interface Kept {
    /** The theme the site wears; none is the site's own colours. */
    line?: string;
    /** The reader's own: the last one in which a colour was changed. */
    own?: string;
}

/** What the site wears now, and what can come back. */
export interface Look extends Kept {
    /** The theme came with a link, and nobody has kept or changed it. */
    isLinked?: boolean;
    /** What the browser keeps under that one. */
    under?: string;
    /** The own theme before this one. No store holds it: it can come back until the page is left. */
    replaced?: string;
}

/** The text in the store; `undefined` where the browser refuses to open it. */
export const readStore = (): string | undefined => {
    try {
        return localStorage.getItem(KEY) ?? '';
    } catch {
        return undefined;
    }
};

/**
 * Reads the text of the store: one line is the reader's own theme, worn; of two the first is worn and
 * the second is the own one.
 *
 * @param text - any text: what is no theme is left out
 */
export const readKept = (text = ''): Kept => {
    const words = text.split(' ').map((one) => (isThemeLine(one) ? one : undefined));
    return { line: words[0], own: words.at(-1) };
};

/**
 * Keeps both for the next visit, in one text: another tab never sees half of a change.
 *
 * @returns whether the browser did it
 */
export const writeStore = ({ line, own }: Kept): boolean => {
    try {
        if (line === own) {
            if (line) localStorage.setItem(KEY, line);
            else localStorage.removeItem(KEY);
        } else localStorage.setItem(KEY, `${line ?? NONE} ${own ?? NONE}`);
        return true;
    } catch {
        return false;
    }
};

/** Reads the address and the store: a link wins, unless it brings what is worn already. */
export const readStart = (): Look => {
    const kept = readKept(readStore());
    const linked = location.hash.startsWith(LINK_START)
        ? location.hash.slice(LINK_START.length)
        : '';
    return isThemeLine(linked) && linked !== kept.line
        ? { line: linked, own: kept.own, isLinked: true, under: kept.line }
        : kept;
};

/**
 * What the line over the page says. It stands on `<html>` as `data-theme-worn`, for the css of the
 * notice: a theme that is worn, one of a link, either over the reader's own, or a change that took the
 * place of the own one.
 */
const markOf = ({ line, own, isLinked, replaced }: Look): string => {
    const over = own && own !== line ? 'over-mine' : '';
    if (isLinked) return over ? `linked-${over}` : 'linked';
    return over || (replaced ? 'changed' : line && 'mine') || '';
};

/** Puts a theme on the site, or takes it off. */
export const wearTheme = (look: Look): void => {
    const root = document.documentElement;
    document.querySelector(`#${STYLE_ID}`)?.remove();
    // Without a theme too: it may lie over the reader's own.
    const mark = markOf(look);
    if (mark) root.dataset.themeWorn = mark;
    else delete root.dataset.themeWorn;
    if (!look.line) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = siteCssOf(look.line);
    document.head.append(style);
};
