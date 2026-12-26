/**
 * @module
 * Builds a script that stands in the head of every page, of the site or of Storybook, from the files
 * the page itself uses: what a link may hold is written once.
 */
import path from 'node:path';
import { build, type Rolldown } from 'vite';
import { ROOT } from './repo-references.ts';

/** Puts the reader's theme on before anything is drawn. */
export const READER_THEME = 'docs/.vitepress/theme/editor/head.ts';

/**
 * The text of the script, small and in one piece.
 *
 * @param file - where it starts, from the root of the repo
 */
export const buildHeadScript = async (file: string): Promise<string> => {
    const { NODE_ENV } = process.env;
    try {
        const [{ output }] = (await build({
            configFile: false,
            logLevel: 'warn',
            // No picture of the repo is copied anywhere.
            publicDir: false,
            build: {
                write: false,
                lib: {
                    entry: path.join(ROOT, file),
                    formats: ['iife'],
                    name: 'headScript'
                }
            }
        })) as Rolldown.RolldownOutput[];
        return output[0].code.trim();
    } finally {
        // Vite's build says "production" for the whole process: `docs:dev` would take that for itself.
        if (NODE_ENV === undefined) delete process.env.NODE_ENV;
        else process.env.NODE_ENV = NODE_ENV;
    }
};
