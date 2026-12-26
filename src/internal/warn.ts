/**
 * @module
 * The library's only `console` call: components never throw, they warn about misuse the
 * types cannot see.
 *
 * The test is the bare text `process.env.NODE_ENV`, Vue's own rule for bundlers: they replace that
 * text and drop the messages from a production build. `typeof process` or `import.meta.env` would
 * not be replaced everywhere, and `@__NO_SIDE_EFFECTS__` here would lose the warnings in Vite's
 * development bundle.
 */
declare const process: { env: { NODE_ENV?: string } };

/** What was printed already. The specs empty it, so each can expect its warning. */
export const printedWarnings = new Set<string>();

/**
 * Prints `[vue-ui] UiButton: <message>` in development, once per component and message however many
 * instances there are. Callers add no guard of their own.
 *
 * @param component - the component's Vue name
 * @param message - what is wrong and what to do instead
 */
export const warn = (component: string, message: string): void => {
    if (process.env.NODE_ENV === 'production') return;
    const text = `[vue-ui] ${component}: ${message}`;
    if (printedWarnings.has(text)) return;
    printedWarnings.add(text);
    console.warn(text);
};
