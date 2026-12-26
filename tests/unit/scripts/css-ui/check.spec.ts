/**
 * `scripts/css-ui/generate.ts` and `origin.ts` — what `check:css-ui` says about a repo where one
 * thing is not the css-ui the origin file names.
 */
// @vitest-environment node
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { checkCssUi, CLASS_LISTS, cssUiFiles } from '../../../../scripts/css-ui/generate';
import { hashOfFolder, integrityOf } from '../../../../scripts/css-ui/origin';
import { writeFiles } from '../../../../scripts/generated-files';
import { CSS_UI_SOURCE, scratchFolder, writeTree } from '../../../support/unit/made-up-css-ui';

/** Where npm installs css-ui. */
const INSTALLED = 'node_modules/@guebbit/css-ui';

/** A lockfile that holds css-ui at one integrity. */
const lockfile = (integrity: string): string =>
    JSON.stringify({ packages: { [INSTALLED]: { integrity } } });

/** A repo where everything is one css-ui. */
const healthyRepo = (): string => {
    const repo = scratchFolder({
        'vendor/css-ui.tgz': 'a tarball',
        'tests/reference/css-ui/public/cat.svg': '<svg/>'
    });
    for (const [file, text] of Object.entries(CSS_UI_SOURCE))
        writeTree(path.join(repo, INSTALLED), { [file]: text });
    for (const name of ['atoms/button', 'atoms/button-neon', 'molecules/panel-action'])
        writeTree(path.join(repo, INSTALLED, 'dist'), { [`${name}.css`]: '.a { top: 0 }' });
    writeTree(path.join(repo, INSTALLED, 'dist'), { 'organisms/card-book.css': '' });

    const integrity = integrityOf(path.join(repo, 'vendor/css-ui.tgz'));
    writeTree(repo, {
        'vendor/origin.json': JSON.stringify({
            tarball: 'vendor/css-ui.tgz',
            integrity,
            copiedHash: hashOfFolder(path.join(repo, 'tests/reference/css-ui'))
        }),
        'package-lock.json': lockfile(integrity),
        'node_modules/.package-lock.json': lockfile(integrity)
    });
    writeFiles(repo, cssUiFiles(path.join(repo, INSTALLED)));
    return repo;
};

describe('check:css-ui', () => {
    it('is silent when all is one css-ui', () => {
        expect(checkCssUi(healthyRepo())).toEqual([]);
    });

    it.each([
        {
            what: 'an edited class list',
            file: CLASS_LISTS,
            message: `${CLASS_LISTS} is out of date: run npm run gen`
        },
        {
            what: 'an edited reference file',
            file: 'tests/reference/css-ui/public/cat.svg',
            message:
                'tests/reference/css-ui/ was changed by hand: only npm run css-ui:refresh writes there'
        },
        {
            what: 'an edited tarball',
            file: 'vendor/css-ui.tgz',
            message: 'vendor/css-ui.tgz is not the package vendor/origin.json names'
        },
        {
            what: 'a second tarball',
            file: 'vendor/older.tgz',
            message: 'vendor/older.tgz does not belong there'
        },
        {
            what: 'another css-ui in the lockfile',
            file: 'package-lock.json',
            text: lockfile('sha512-other'),
            message:
                'package-lock.json has another @guebbit/css-ui than vendor/origin.json: run npm install'
        },
        {
            what: 'another css-ui installed, of the same version',
            file: 'node_modules/.package-lock.json',
            text: lockfile('sha512-other'),
            message: 'node_modules has another @guebbit/css-ui than vendor/origin.json: run npm ci'
        }
    ])('names $what', ({ file, text = 'edited', message }) => {
        const repo = healthyRepo();
        writeTree(repo, { [file]: text });

        expect(checkCssUi(repo)).toEqual([message]);
    });
});
