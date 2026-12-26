/**
 * @module
 * The letters on the seal. css-ui draws them from a variable, which has to hold a CSS string: a text
 * without quotes would take the whole flap away.
 */

/**
 * A text as a CSS string: in single quotes, as css-ui writes it, with what would end it escaped.
 *
 * @param seal - the letters; an empty text is no seal of its own
 */
export const sealText = (seal: string | null | undefined): string | undefined =>
    seal ? `'${seal.replaceAll(/['\\]/g, String.raw`\$&`).replaceAll(/\s+/g, ' ')}'` : undefined;
