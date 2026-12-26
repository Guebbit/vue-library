/**
 * What a screen reader is told of the forms, molecules and organisms, against the files in
 * `tests/browser/snapshots`.
 *
 * A new one: create the file empty, run `npm run test:visual -- snapshots --grep "<folder>/"
 * --update-snapshots`, and read what it wrote. A change is accepted by reading the diff.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { expectSnapshot, foldersToSnapshot, listSnapshots } from '../support/browser/snapshots';
import { expect, test } from '../support/browser/stage';

const snapshots = listSnapshots();

for (const { file, title } of snapshots)
    test(title, async ({ stage }, info) => {
        const isUpdate = ['all', 'changed'].includes(info.config.updateSnapshots);

        const { problems } = await stage.show({ example: title }, async (root) => {
            if (isUpdate) writeFileSync(file, `${await root.ariaSnapshot()}\n`);
            else await expectSnapshot(root, readFileSync(file, 'utf8'), title);
        });

        expect(problems).toEqual([]);
    });

for (const folder of foldersToSnapshot())
    test(`${folder}/snapshot`, () => {
        expect(
            snapshots.filter((snapshot) => snapshot.folder === folder),
            `tests/browser/snapshots/${folder} has no .aria.yml file`
        ).not.toEqual([]);
    });
