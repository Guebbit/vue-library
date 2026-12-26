/**
 * @module
 * Our two themes, read from the css files that hold them: nobody copies a colour. VitePress runs
 * `load` while it builds, and the pages get what it gives as `data`.
 * https://vitepress.dev/guide/data-loading
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';
import { ROOT } from '../../../../scripts/docs/repo-references.ts';
import { pageFromVariables, type Theme } from './model.ts';

/** Where they stand. */
const FILES = {
    site: 'docs/theme/roles.css',
    app: 'tests/package/apps/getting-started/src/theme.css',
    appDark: 'tests/package/apps/guide/src/dark.css'
};

/** Our themes, by where a reader meets them. */
export interface OwnThemes {
    /** What this site wears by itself. */
    site: Theme;
    /** Of the page "Getting started", with the dark one of the page "Theming". */
    gettingStarted: Theme;
}

/** What VitePress puts here for the pages. */
declare const data: OwnThemes;

export { data };

/** The variables a file sets under one selector. */
const variablesUnder = (selector: string, file: string): Record<string, string> => {
    const found: Record<string, string> = {};
    postcss.parse(readFileSync(path.join(ROOT, file), 'utf8')).walkRules(selector, (rule) => {
        rule.walkDecls(/^--/, ({ prop, value }) => {
            found[prop] = value;
        });
    });
    return found;
};

/** A dark page changes some values of the light one. */
const themeOf = (light: Record<string, string>, dark: Record<string, string>): Theme => ({
    light: pageFromVariables(light),
    dark: pageFromVariables({ ...light, ...dark })
});

export default {
    watch: Object.values(FILES).map((file) => path.join(ROOT, file)),
    load: (): OwnThemes => ({
        site: themeOf(variablesUnder(':root', FILES.site), variablesUnder('.dark', FILES.site)),
        gettingStarted: themeOf(
            variablesUnder(':root', FILES.app),
            variablesUnder(':root', FILES.appDark)
        )
    })
};
