/**
 * @module
 * The ids of a component's parts, built from the component's own.
 */

/**
 * The id of a part.
 *
 * @example partId('v-1', 'hint') // 'v-1-hint'
 */
export const partId = (id: string, part: string): string => `${id}-${part}`;
