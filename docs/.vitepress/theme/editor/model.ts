/**
 * @module
 * A theme as data: five roles for a light and a dark page, read, judged, and written as css or as one
 * line of text (`line.ts`). Only the editor loads it. No Vue and no page in here, so that another site
 * can use it as it is.
 */
import {
    channelsOf,
    colorsIn,
    isDarkColor,
    isThemeLine,
    luminanceOf,
    PREFIXES,
    ROLES,
    rolesIn,
    tripletOf
} from './line.ts';

/** One of them. */
export type Role = (typeof ROLES)[number];

/** The two pages of a theme. */
export const MODES = ['light', 'dark'] as const;

/** One of them. */
export type Mode = (typeof MODES)[number];

/** The colours of a role, each as six hex digits. */
export interface RoleColors {
    color: string;
    /** The text on it. Unset: black or white, whichever is easier to read. */
    text?: string;
    /** The colour under the pointer. Unset: css-ui mixes some of the text into `color`. */
    active?: string;
    /** The text on `active`, as `text`. */
    activeText?: string;
}

/** The roles of one page. */
export type PageColors = Record<Role, RoleColors>;

/** The roles of both. */
export type Theme = Record<Mode, PageColors>;

const BLACK = '000000';

const WHITE = 'ffffff';

/** css-ui's limits, from "Contrast" in its guide to theming. */
export const LIMITS = {
    /** A text on its ground. */
    text: 4.5,
    /** The same at rest, where the role has no pair of its own under the pointer. */
    textAlone: 5.4,
    /** A line or an icon on the page. */
    line: 3
};

/** How much of its own colour lies under an outlined or plain button that the pointer is on. */
export const TINT = 0.1;

const hexOf = (channels: number[]): string =>
    channels.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('');

/** A colour on its way to another: `share` 0 is the first, 1 the second. */
const mix = (from: string, to: string, share: number): string => {
    const aim = channelsOf(to);
    return hexOf(channelsOf(from).map((channel, at) => channel + (aim[at] - channel) * share));
};

/**
 * Reads a colour as people write it: `#0af`, `00aaff`, `0 170 255`, `rgb(0, 170, 255)`.
 *
 * @param text - what was written
 * @returns six hex digits, or `undefined`
 */
export const readColor = (text: string): string | undefined => {
    const written = text.trim().toLowerCase();
    const digits = /^#?([\da-f]{6}|[\da-f]{3})$/.exec(written)?.[1];
    if (digits) return digits.length === 6 ? digits : digits.replaceAll(/./g, '$&$&');
    const numbers = /^(?:\d{1,3}(?:\s*,\s*|\s+)){2}\d{1,3}$/
        .exec(/^rgb\((.*)\)$/.exec(written)?.[1].trim() ?? written)?.[0]
        .split(/[\s,]+/)
        .map(Number);
    return numbers?.every((channel) => channel <= 255) ? hexOf(numbers) : undefined;
};

/** Contrast of two colours, 1 to 21. https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio */
export const contrast = (one: string, other: string): number => {
    const [first, second] = [luminanceOf(one), luminanceOf(other)];
    return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};

/** Black or white, whichever is easier to read on a colour. One of the two always has 4.5. */
export const bestText = (color: string): string => (isDarkColor(color) ? WHITE : BLACK);

/** Which of the two kinds of page a ground is: the browser draws its own parts of a control to suit. */
export const schemeOf = ({ surface }: PageColors): Mode =>
    isDarkColor(surface.color) ? 'dark' : 'light';

/** The colours of a role with each text filled in. */
export const resolveRole = ({
    color,
    text = bestText(color),
    active,
    activeText
}: RoleColors): RoleColors & { text: string } => ({
    color,
    text,
    ...(active && { active, activeText: activeText ?? bestText(active) })
});

/**
 * A contrast with one digit after the point, as css-ui's guide writes it. One that fails never reads
 * as if it passed: 4.47 is 4.4.
 *
 * @param ratio - the contrast
 * @param limit - what it is held to
 */
export const formatRatio = (ratio: number, limit: number): string => {
    const rounded = ratio.toFixed(1);
    return ratio < limit && Number(rounded) >= limit
        ? (Math.floor(ratio * 10) / 10).toFixed(1)
        : rounded;
};

/** One pair of colours, judged. */
export interface Check {
    /**
     * The text on the role, the text on its colour under the pointer, the role on the page, and the
     * colour under the pointer on a tint of itself, as outlined and plain buttons draw it.
     */
    pair: 'text' | 'active' | 'page' | 'tint';
    ratio: number;
    /** What it needs. */
    limit: number;
    isGood: boolean;
}

/** Contrast of a colour on a tint of itself, which lies on the page. */
const tintContrast = (ink: string, ground: string): number => contrast(ink, mix(ground, ink, TINT));

/** Judges the pairs of one role. */
export const checksOf = (page: PageColors, role: Role): Check[] => {
    const { color, text, active, activeText = '' } = resolveRole(page[role]);
    const check = (pair: Check['pair'], ratio: number, limit: number): Check => ({
        pair,
        ratio,
        limit,
        isGood: ratio >= limit
    });
    return [
        check('text', contrast(text, color), active ? LIMITS.text : LIMITS.textAlone),
        ...(active ? [check('active', contrast(activeText, active), LIMITS.text)] : []),
        ...(role === 'surface'
            ? []
            : [
                  check('page', contrast(color, page.surface.color), LIMITS.text),
                  check('tint', tintContrast(active ?? color, page.surface.color), LIMITS.text)
              ])
    ];
};

/** Whether any colour can be read on a tint of itself there: on a middle grey none can. */
const canTint = (ground: string): boolean => tintContrast(bestText(ground), ground) >= LIMITS.text;

/**
 * The nearest shade of a colour that can be read on the page and carries black or white text.
 *
 * @param from - the colour
 * @param ground - the page
 * @param needs - what its text needs, and whether the colour is also drawn on a tint of itself
 */
const readableShade = (
    from: string,
    ground: string,
    { text, isTinted }: { text: number; isTinted: boolean }
): string => {
    // Away from the page: the end of this way always passes.
    const aim = bestText(ground);
    const isReadable = (shade: string): boolean =>
        contrast(shade, ground) >= LIMITS.text &&
        contrast(shade, bestText(shade)) >= text &&
        (!isTinted || !canTint(ground) || tintContrast(shade, ground) >= LIMITS.text);
    for (let step = 0; step < 100; step += 1) {
        const shade = mix(from, aim, step / 100);
        if (isReadable(shade)) return shade;
    }
    return aim;
};

/** A weak pair in words, and the way out where there is one. */
export interface Advice {
    words: string;
    cure?: {
        /** What the button says. */
        label: string;
        change: Partial<RoleColors>;
    };
}

/** "Use black text". */
const textCure = (color: string, key: 'text' | 'activeText'): Advice['cure'] => ({
    label: `Use ${bestText(color) === BLACK ? 'black' : 'white'} text`,
    change: { [key]: undefined }
});

/** One press for every shade of a role: its colour, and the one under the pointer where that is weak too. */
const shadeCure = (page: PageColors, role: Role): Advice['cure'] => {
    const { color, active } = page[role];
    const ground = page.surface.color;
    const isWeak = (one: Check['pair']): boolean =>
        checksOf(page, role).some(({ pair, isGood }) => pair === one && !isGood);
    const needs = active
        ? { text: LIMITS.text, isTinted: false }
        : { text: LIMITS.textAlone, isTinted: true };
    const shade = readableShade(color, ground, needs);
    return {
        label: bestText(ground) === BLACK ? 'Darken it' : 'Lighten it',
        change: {
            ...(shade !== color && { color: shade, text: undefined }),
            ...(active &&
                isWeak('tint') &&
                canTint(ground) && {
                    active: readableShade(active, ground, { text: LIMITS.text, isTinted: true }),
                    activeText: undefined
                })
        }
    };
};

/**
 * What to say of the weak pairs of a role. Empty when all is well.
 *
 * @param page - the roles of one page
 * @param role - the one asked about
 */
export const adviceFor = (page: PageColors, role: Role): Advice[] => {
    const { color, active } = page[role];
    const weak = checksOf(page, role).filter(({ isGood }) => !isGood);
    const isOffPage = weak.some(({ pair }) => pair === 'page');
    let isShadeOffered = false;
    // One button for one shade, beside the first sentence that asks for it.
    const offerShade = (): Pick<Advice, 'cure'> => {
        if (isShadeOffered) return {};
        isShadeOffered = true;
        return { cure: shadeCure(page, role) };
    };
    return (
        weak
            // Too weak on the page is too weak on a tint of it: said once.
            .filter(({ pair }) => pair !== 'tint' || active || !isOffPage)
            .map(({ pair, ratio, limit }): Advice => {
                const shown = formatRatio(ratio, limit);
                if (pair === 'active')
                    return {
                        words: `The text on the engaged colour has ${shown}, and needs 4.5.`,
                        cure: textCure(active!, 'activeText')
                    };
                if (pair === 'page')
                    return {
                        words:
                            ratio < LIMITS.line
                                ? `${formatRatio(ratio, LIMITS.line)} on the page: too weak there for a text (4.5) and for a line (3). Use it filled or tonal.`
                                : `${shown} on the page: enough for a line, not for a text (4.5). Use it filled or tonal.`,
                        ...offerShade()
                    };
                if (pair === 'tint')
                    return {
                        words: `Under the pointer the text of an outlined or plain button has ${shown}, and needs 4.5.`,
                        ...(canTint(page.surface.color) && offerShade())
                    };
                const words =
                    ratio < LIMITS.text
                        ? `The text on it has ${shown}, and needs ${limit}.`
                        : `The text on it has ${shown}. Without another colour under the pointer it needs 5.4.`;
                if (contrast(bestText(color), color) >= limit)
                    return { words, cure: textCure(color, 'text') };
                // The page's own colour is nobody's to choose but the reader's.
                return role === 'surface' ? { words } : { words, ...offerShade() };
            })
    );
};

/** How many sentences a page gives. */
export const countWeak = (page: PageColors): number =>
    ROLES.flatMap((role) => adviceFor(page, role)).length;

/**
 * Gives a role another colour under the pointer, or takes it away. On both pages at once: the light
 * one alone would shine through on the dark one.
 */
export const withEngaged = (theme: Theme, role: Role, isOn: boolean): Theme => {
    const pageWith = (page: PageColors): PageColors => {
        const { color, text } = page[role];
        const away = resolveRole(page[role]).text === WHITE ? BLACK : WHITE;
        return {
            ...page,
            [role]: { color, text, ...(isOn && { active: mix(color, away, 0.25) }) }
        };
    };
    return { light: pageWith(theme.light), dark: pageWith(theme.dark) };
};

/**
 * The line of a theme: `1`, then ten roles, the light page first. A role is 12 digits, the colour and
 * its text, or 24 with the pair under the pointer.
 */
export const writeTheme = (theme: Theme): string =>
    [
        '1',
        ...MODES.flatMap((mode) =>
            ROLES.map((role) => {
                const {
                    color,
                    text,
                    active = '',
                    activeText = ''
                } = resolveRole(theme[mode][role]);
                return `${color}${text}${active}${activeText}`;
            })
        )
    ].join('.');

/** A text that is the best one by itself is no choice: it follows when the colour changes. */
const chosenText = (color: string, text: string): string | undefined =>
    text === bestText(color) ? undefined : text;

const parseRole = (digits: string): RoleColors => {
    const [color, text, active, activeText] = colorsIn(digits);
    return {
        color,
        text: chosenText(color, text),
        ...(active && { active, activeText: chosenText(active, activeText) })
    };
};

const pageFrom = (colorsOf: (role: Role) => RoleColors): PageColors => ({
    primary: colorsOf('primary'),
    secondary: colorsOf('secondary'),
    success: colorsOf('success'),
    error: colorsOf('error'),
    surface: colorsOf('surface')
});

/**
 * Reads a line.
 *
 * @param line - from a link or a store: any text
 * @returns the theme, or `undefined` when a single character is wrong
 */
export const parseTheme = (line: string): Theme | undefined => {
    if (!isThemeLine(line)) return undefined;
    const roles = rolesIn(line).map((digits) => parseRole(digits));
    const [light, dark] = [0, ROLES.length].map((start) =>
        pageFrom((role) => roles[start + ROLES.indexOf(role)])
    );
    return { light, dark };
};

/**
 * Reads the roles of a page from css variables.
 *
 * @param variables - `{ '--primary': '0 188 212', … }`
 * @throws {Error} that names the variable which is missing or no colour
 */
export const pageFromVariables = (variables: Readonly<Record<string, string>>): PageColors => {
    const read = (name: string): string => {
        const color = readColor(variables[name] ?? '');
        if (!color) throw new Error(`${name} is no colour: "${variables[name] ?? ''}"`);
        return color;
    };
    return pageFrom((role) => {
        const color = read(`--${role}`);
        const engaged = `--active-${role}` in variables && read(`--active-${role}`);
        return {
            color,
            text: chosenText(color, read(`--on-${role}`)),
            ...(engaged && {
                active: engaged,
                activeText: chosenText(engaged, read(`--active-on-${role}`))
            })
        };
    });
};

/** The css variables of a page, in the order of the roles. */
export const variablesOf = (page: PageColors): Record<string, string> =>
    Object.fromEntries(
        ROLES.flatMap((role) => {
            const { color, text, active, activeText } = resolveRole(page[role]);
            return [color, text, active, activeText].flatMap((hex, at) =>
                hex ? [[`${PREFIXES[at]}${role}`, tripletOf(hex)]] : []
            );
        })
    );

const declarations = (variables: Readonly<Record<string, string>>, indent: string): string[] =>
    Object.entries(variables).map(([name, value]) => `${indent}${name}: ${value};`);

/**
 * One page in the file. Its scheme goes with it: the browser draws the parts css does not reach, as the
 * sign that opens a calendar.
 */
const partOf = (page: PageColors, indent = '    '): string[] => [
    `${indent}color-scheme: ${schemeOf(page)};`,
    ...declarations(variablesOf(page), indent)
];

/** When a page is dark: as the system says, by the class `dark` on `<html>`, or never. */
export type DarkBy = 'system' | 'class' | 'none';

/**
 * The whole `src/theme.css` of an app, in the form of the page "Getting started".
 *
 * @param theme - the colours
 * @param darkBy - what makes the page dark
 */
export const fileOf = (theme: Theme, darkBy: DarkBy): string => {
    const dark = (indent?: string): string[] => partOf(theme.dark, indent);
    const darkBlocks: Record<DarkBy, string[]> = {
        system: [
            '@media (prefers-color-scheme: dark) {',
            '    :root {',
            ...dark('        '),
            '    }',
            '}',
            ''
        ],
        class: ['/* With `<html class="dark">`. */', '.dark {', ...dark(), '}', ''],
        none: []
    };
    const hasEngaged = ROLES.some((role) => theme.light[role].active);
    return [
        '/* Your colours: red, green and blue, each from 0 to 255.',
        `   Each \`--on-…\` is the text on that colour${hasEngaged ? ', each `--active-…`' : '. */'}`,
        ...(hasEngaged ? ['   the pair under the pointer. */'] : []),
        ':root {',
        ...partOf(theme.light),
        '}',
        '',
        ...darkBlocks[darkBy],
        'body {',
        '    background: rgb(var(--surface));',
        '    color: rgb(var(--on-surface));',
        '    font-family: system-ui, sans-serif;',
        '}',
        ''
    ].join('\n');
};
