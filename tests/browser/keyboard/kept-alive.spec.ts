/**
 * Every component that opens a box, in a view that `<KeepAlive>` puts aside: the box and `open` say
 * the same when the view is back, the app can open it again, and nothing listens on the page
 * meanwhile. One spec for all, so that a new box has one line to add.
 */
import { expect, test } from '../../support/browser/index';
import type { KeptKind } from '../page/kept-samples';

/** The samples as the page's server knows them. */
const MODULE = '/tests/browser/page/kept-samples.tsx';

/** What the module gives. */
type Samples = typeof import('../page/kept-samples');

/** Each box, and whether it is still open when the view is back: only what stays in the page is. */
const KINDS: Record<KeptKind, boolean> = {
    popover: false,
    'popover-comic': false,
    tooltip: false,
    dropdown: false,
    'dropdown-signs': false,
    dialog: false,
    'dialog that is not modal': false,
    'dialog-envelope': false,
    disclosure: true,
    'disclosure-fold': true,
    'list as details': false,
    'list as popover': false
};

for (const [kind, isStillOpen] of Object.entries(KINDS))
    test(`@engines a kept view tells the truth about its box: ${kind}`, async ({ page }) => {
        const result = await page.evaluate(
            async ([module, asked]) => {
                const { keepAndReturn } = (await import(module)) as Samples;
                return keepAndReturn(asked);
            },
            [MODULE, kind as KeptKind] as const
        );

        expect(result).toEqual({
            opened: { isOpen: true, held: true },
            leftListening: [],
            back: { isOpen: isStillOpen, held: isStillOpen },
            again: { isOpen: true, held: true }
        });
    });

for (const kind of Object.keys(KINDS) as KeptKind[])
    test(`@engines a box the app keeps open is open when its view is back: ${kind}`, async ({
        page
    }) => {
        const seen = await page.evaluate(
            async ([module, asked]) => {
                const { keepRefusing } = (await import(module)) as Samples;
                return keepRefusing(asked);
            },
            [MODULE, kind] as const
        );

        expect(seen).toEqual([true, true]);
    });

test('@engines a file zone hears a paste only while its view is there', async ({ page }) => {
    const counts = await page.evaluate(
        async (module) => ((await import(module)) as Samples).keepZone(),
        MODULE
    );

    expect(counts).toEqual([1, 0, 1]);
});
