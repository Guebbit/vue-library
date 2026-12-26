/**
 * The library's own `[vue-ui]` warnings, as a spec reads them. Vue's `[Vue warn]` is another matter:
 * `expect-warning.ts`.
 */
import { printedWarnings } from '../../../src/internal/warn';

/** What every warning of the library starts with. */
const LIBRARY_PREFIX = '[vue-ui] ';

/**
 * Makes the library warn again. It speaks once per component and message, so a warning another
 * test caused would be missing here. Call it before each expected warning.
 */
export const forgetWarnings = (): void => {
    printedWarnings.clear();
};

/**
 * Forgets what was printed, then collects the library's warnings instead of printing them. Every
 * other message still reaches the console. `setup.ts` puts the console back after the test.
 *
 * @returns the messages so far, without the prefix: `UiButton: …`. The list grows as they come.
 */
export const collectWarnings = (): string[] => {
    forgetWarnings();
    const collected: string[] = [];
    const target: Pick<Console, 'warn'> = console;
    const print = target.warn;
    target.warn = (...arguments_: unknown[]) => {
        const [first] = arguments_;
        if (typeof first === 'string' && first.startsWith(LIBRARY_PREFIX))
            collected.push(first.slice(LIBRARY_PREFIX.length));
        else print.apply(console, arguments_);
    };
    return collected;
};
