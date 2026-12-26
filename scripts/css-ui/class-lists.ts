/**
 * @module
 * What each css-ui component is made of, read from the packed package: its level, the components it
 * is built on, its classes and its variables. The generated lists and the change list both use this,
 * so a fix here never looks like a change of css-ui.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

/** css-ui's three levels. */
export const LEVELS = ['atoms', 'molecules', 'organisms'] as const;

/** The state and motion words nearly every component's css names, whether it reacts to them or not. */
const SHARED = new Set([
    'active',
    'animate-active',
    'animate-on-active',
    'animate-on-hover',
    'animate-once',
    'disabled'
]);

/** One css-ui component. Every list is sorted. */
export interface FolderClasses {
    level: (typeof LEVELS)[number];
    /** The css-ui folders it is built on. */
    bases: string[];
    /** Classes neither shared nor from a base, whatever their prefix. */
    own: string[];
    /** Classes that the css of a base has too. */
    inherited: string[];
    /** The state and motion words its css names. */
    shared: string[];
    /** Its variables, by full name: `--button-padding`. */
    variables: string[];
}

/** Every css-ui component by its folder name. */
export type CssUiClasses = Record<string, FolderClasses>;

/** One folder as found, before its classes are sorted into lists. */
interface Found {
    level: (typeof LEVELS)[number];
    bases: string[];
    classes: string[];
    variables: string[];
}

/**
 * The path of one component's css in the package.
 *
 * @param level - its level
 * @param folder - its folder
 */
export const cssPath = (level: string, folder: string): string => `dist/${level}/${folder}.css`;

/** Whether a rule is a step of `@keyframes`, such as `50%`, and no selector. */
const isKeyframe = (rule: postcss.Rule): boolean =>
    rule.parent?.type === 'atrule' && (rule.parent as postcss.AtRule).name.endsWith('keyframes');

/**
 * Every selector of a stylesheet with its declarations, `@keyframes` left out.
 *
 * @param css - the stylesheet
 * @param visit - called once per rule
 */
export const walkSelectors = (css: postcss.Root, visit: (rule: postcss.Rule) => void): void => {
    css.walkRules((rule) => {
        if (!isKeyframe(rule)) visit(rule);
    });
};

/** The class names a stylesheet's selectors hold. */
const classesOf = (css: postcss.Root, file: string): string[] => {
    const classes = new Set<string>();
    walkSelectors(css, ({ selector }) => {
        const bare = selector.replaceAll(/\[[^\]]*\]/g, '');
        // css-ui writes none; reading one would need a real selector parser.
        if (bare.includes('\\')) throw new Error(`${file}: "${selector}" has an escaped name`);
        for (const [, name] of bare.matchAll(/\.(-?[_a-z][\w-]*)/gi)) classes.add(name);
    });
    return [...classes].toSorted();
};

/** The variables of one component a stylesheet sets or reads. */
const variablesOf = (css: postcss.Root, folder: string): string[] => {
    const names = new Set<string>();
    css.walk((node) => {
        let text = '';
        if (node.type === 'decl') text = `${node.prop}:${node.value}`;
        else if (node.type === 'atrule') text = node.params;
        for (const [name] of text.matchAll(/--[\w-]+/g))
            if (name.startsWith(`--${folder}-`)) names.add(name);
    });
    return [...names].toSorted();
};

/** The folders whose `architecture` a component loads, read as css-ui's own docs read them. */
const basesOf = (sources: string): string[] => {
    const architecture = path.join(sources, '_architecture.scss');
    if (!existsSync(architecture)) return [];
    const loads = readFileSync(architecture, 'utf8').matchAll(
        /^\s*@use\s+['"][^'"]*\/([\w-]+)\/architecture['"]/gm
    );
    return [...new Set([...loads].map(([, folder]) => folder))].toSorted();
};

/** Reads one component's files. */
const readFolder = (packageFolder: string, level: Found['level'], folder: string): Found => {
    const file = cssPath(level, folder);
    if (!existsSync(path.join(packageFolder, file)))
        throw new Error(`css-ui's package has no ${file} for its component ${folder}`);
    const css = postcss.parse(readFileSync(path.join(packageFolder, file), 'utf8'));
    return {
        level,
        bases: basesOf(path.join(packageFolder, 'src/components', level, folder)),
        classes: classesOf(css, file),
        variables: variablesOf(css, folder)
    };
};

/**
 * Reads every component of a css-ui package.
 *
 * @param packageFolder - the unpacked or installed package
 * @returns the components, sorted by folder name
 */
export const readCssUi = (packageFolder: string): CssUiClasses => {
    const found = new Map(
        LEVELS.flatMap((level) =>
            readdirSync(path.join(packageFolder, 'src/components', level), { withFileTypes: true })
                .filter((entry) => entry.isDirectory())
                .map(({ name }) => [name, readFolder(packageFolder, level, name)] as const)
        ).toSorted(([first], [second]) => (first < second ? -1 : 1))
    );

    const sorted: CssUiClasses = {};
    for (const [folder, { level, bases, classes, variables }] of found) {
        const fromBases = new Set(bases.flatMap((base) => found.get(base)?.classes ?? []));
        const rest = classes.filter((name) => !SHARED.has(name));
        sorted[folder] = {
            level,
            bases,
            own: rest.filter((name) => !fromBases.has(name)),
            inherited: rest.filter((name) => fromBases.has(name)),
            shared: classes.filter((name) => SHARED.has(name)),
            variables
        };
    }
    return sorted;
};
