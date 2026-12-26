/**
 * @module
 * What the elements of a drawing look like, in numbers. Two pictures can be nearly the same while a
 * corner lost its radius: that is a dozen pixels. From css-ui's `test/visual/_computed-styles.js`.
 */
/* eslint-disable unicorn/consistent-function-scoping -- `readStyles` runs in the page: what it calls must be inside it */
import type { Locator } from '@playwright/test';

/** Red, green, blue and alpha, from 0 to 255. */
type Rgba = [number, number, number, number];

/** One layer of a shadow. */
interface ShadowLayer {
    color: Rgba;
    lengths: number[];
}

/** One element, or one `::before` or `::after`, as it is drawn. */
export interface ElementStyle {
    /** Its first css-ui class, or its tag, and the piece: `button-icon`, `button::before`. */
    part: string;
    /** Whether anything of it can be seen. */
    drawn: boolean;
    size: number[];
    radius: number[];
    'border width': number[];
    'border colour': (Rgba | null)[];
    fill: Rgba | null;
    'text colour': Rgba | null;
    shadow: ShadowLayer[];
}

/** One property that differs. */
export interface StyleDifference {
    part: string;
    property: string;
    reference: unknown;
    current: unknown;
}

/** Sizes and radii in pixels, colours in steps of 255, shadow lengths in halves of a pixel: less is rounding. */
const TOLERANCE = {
    size: 1,
    radius: 1,
    'border width': 0.5,
    'border colour': 3,
    fill: 3,
    'text colour': 3,
    shadow: 3
} as const;

/**
 * Reads the size, corners, borders, colours and shadow of every element of a drawing and of what
 * it draws by itself, in the order of the document. Values that cannot be seen are left out: the
 * colour of a border without width, a transparent fill.
 *
 * @param stage - the element that holds the drawing
 */
export const readStyles = (stage: Locator): Promise<ElementStyle[]> =>
    stage.evaluate((root) => {
        const canvas = document
            .createElement('canvas')
            .getContext('2d', { willReadFrequently: true })!;

        const toRgba = (color: string): Rgba | null => {
            canvas.clearRect(0, 0, 1, 1);
            canvas.fillStyle = color;
            canvas.fillRect(0, 0, 1, 1);
            const [red, green, blue, alpha] = canvas.getImageData(0, 0, 1, 1).data;
            return alpha === 0 ? null : [red, green, blue, alpha];
        };

        // A layer reads `<colour> 0px 2px 4px 0px inset`, whatever function the colour is written
        // with. An element that is not rendered has an empty style.
        const toShadow = (shadow: string): ShadowLayer[] =>
            ['none', ''].includes(shadow)
                ? []
                : shadow.split(/,\s*(?=[a-z])/).flatMap((layer) => {
                      const color = toRgba(
                          layer.replaceAll(/-?[\d.]+(?:e-\d+)?px|inset/g, '').trim()
                      );
                      const lengths = (layer.match(/-?[\d.]+(?:e-\d+)?px/g) ?? []).map((length) =>
                          Number.parseFloat(length)
                      );
                      return color && lengths.some((length) => length !== 0)
                          ? [{ color, lengths }]
                          : [];
                  });

        /** The outer size of a piece, which has no `offsetWidth`; without a box it is not drawn. */
        const pieceSize = (style: CSSStyleDeclaration): number[] => {
            if (['none', 'normal'].includes(style.content) || style.display === 'none')
                return [0, 0];
            const outer = (length: string, edges: string[]) => {
                const inner = Number.parseFloat(length) || 0;
                return style.boxSizing === 'border-box'
                    ? inner
                    : edges.reduce(
                          (sum, edge) => sum + Number.parseFloat(style.getPropertyValue(edge)),
                          inner
                      );
            };
            const edges = (...sides: string[]) =>
                sides.flatMap((side) => [`padding-${side}`, `border-${side}-width`]);
            return [
                outer(style.width, edges('left', 'right')),
                outer(style.height, edges('top', 'bottom'))
            ];
        };

        const read = (element: HTMLElement, piece: string): ElementStyle => {
            const style = getComputedStyle(element, piece || null);
            const [width, height] = piece
                ? pieceSize(style)
                : [element.offsetWidth, element.offsetHeight];

            const sides = ['top', 'right', 'bottom', 'left'].map((side) => {
                const color = toRgba(style.getPropertyValue(`border-${side}-color`));
                const size = Number.parseFloat(style.getPropertyValue(`border-${side}-width`));
                return size > 0 && color ? { size, color } : null;
            });

            // The larger of the two radii of a corner. A percentage is of the box, and no corner is
            // rounder than half of it.
            const corners = ['top-left', 'top-right', 'bottom-right', 'bottom-left'].map(
                (corner) => {
                    const [horizontal, vertical = horizontal] = style
                        .getPropertyValue(`border-${corner}-radius`)
                        .split(' ', 2);
                    const toPixels = (radius: string, length: number) =>
                        radius.endsWith('%')
                            ? (length * Number.parseFloat(radius)) / 100
                            : Number.parseFloat(radius);
                    return Math.min(
                        Math.max(toPixels(horizontal, width), toPixels(vertical, height)),
                        Math.max(width, height) / 2
                    );
                }
            );

            const hasText = piece
                ? !['none', 'normal'].includes(style.content) &&
                  style.display !== 'none' &&
                  !/^"\s*"$/.test(style.content)
                : [...element.childNodes].some(
                      (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim() !== ''
                  );
            const fill = toRgba(style.backgroundColor);
            const shadow = toShadow(style.boxShadow);
            // A piece often is only a box to hold or to clip something: it has to paint to count.
            const paints =
                !piece ||
                hasText ||
                fill !== null ||
                shadow.length > 0 ||
                sides.some(Boolean) ||
                style.backgroundImage !== 'none';
            const name =
                [...element.classList].find((word) => !/^(?:use-|animate-|active$)/.test(word)) ??
                element.tagName.toLowerCase();

            return {
                part: `${name}${piece}`,
                // The text of a piece is drawn whatever its box: a quotation mark has a line height
                // of 0, an inline piece no size to read.
                drawn:
                    ((width > 0 && height > 0) || (piece !== '' && hasText)) &&
                    paints &&
                    style.visibility === 'visible',
                size: [width, height],
                radius: corners,
                'border width': sides.map((side) => side?.size ?? 0),
                'border colour': sides.map((side) => side?.color ?? null),
                fill,
                'text colour': hasText ? toRgba(style.color) : null,
                shadow
            };
        };

        return [...root.querySelectorAll('*')]
            .filter((element) => element instanceof HTMLElement)
            .filter((element) => element.tagName !== 'STYLE')
            .flatMap((element) => ['', '::before', '::after'].map((piece) => read(element, piece)));
    });

/* eslint-enable unicorn/consistent-function-scoping -- from here on it is Node again */

/** A shadow as its colour and its lengths, in halves of a pixel. */
const nameShadow = (layers: ShadowLayer[]) =>
    layers.length === 0
        ? null
        : {
              lengths: layers
                  .map(({ lengths }) =>
                      lengths.map((length) => Math.round(length * 2) / 2).join(' ')
                  )
                  .join(', '),
              color: layers[0].color.slice(0, 3)
          };

/** Whether two values are the same but for rounding. */
const isSame = (first: unknown, second: unknown, tolerance: number): boolean => {
    if (typeof first === 'number' && typeof second === 'number')
        return Math.abs(first - second) <= tolerance;
    if (!first || !second || typeof first !== 'object' || typeof second !== 'object')
        return first === second;
    const [one, other] = [Object.entries(first), Object.values(second) as unknown[]];
    return (
        one.length === other.length &&
        one.every(([, value], index) => isSame(value, other[index], tolerance))
    );
};

/**
 * What differs between two drawings: the part, the property and both values. Elements are compared
 * by their place, so a different number of them is the one difference reported.
 *
 * @param reference - css-ui's side
 * @param current - ours
 */
export const compareStyles = (
    reference: ElementStyle[],
    current: ElementStyle[]
): StyleDifference[] => {
    if (reference.length !== current.length)
        return [
            {
                part: 'elements',
                property: 'number',
                reference: reference.length / 3,
                current: current.length / 3
            }
        ];
    return current.flatMap((element, index) => {
        const original = reference[index];
        if (!element.drawn && !original.drawn) return [];
        return Object.entries(TOLERANCE).flatMap(([property, tolerance]) => {
            const [before, after] = [original, element].map((style) =>
                property === 'shadow'
                    ? nameShadow(style.shadow)
                    : style[property as keyof typeof TOLERANCE]
            );
            return isSame(before, after, tolerance)
                ? []
                : [{ part: element.part, property, reference: before, current: after }];
        });
    });
};
