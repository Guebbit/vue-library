/**
 * What the base asks of the browser itself, in all three: `Intl` for the dates, and the computed
 * style for the colour check, which jsdom cannot give.
 */
import { expect, type Stage, test } from '../support/browser/stage';
import { dateSamples } from './page/base-samples';

/** The samples as the page's server knows them. */
const MODULE = '/tests/browser/page/base-samples.ts';

/** What the console says when the fixture is shown in a colour. */
const messagesFor = async (stage: Stage, color: string): Promise<string[]> => {
    const { problems } = await stage.show({ html: '<p>Colour</p>', style: '' }, () =>
        stage.page.evaluate(
            async ([module, role]) => {
                const { showColor } = (await import(module)) as {
                    showColor: (color: string) => void;
                };
                showColor(role);
            },
            [MODULE, color]
        )
    );
    return problems;
};

test('base/dates are the same as in Node @engines', async ({ stage }) => {
    const { seen, problems } = await stage.show({ html: '<p>Dates</p>', style: '' }, () =>
        stage.page.evaluate(async (module) => {
            const loaded = (await import(module)) as {
                dateSamples: () => Record<string, unknown>;
            };
            return loaded.dateSamples();
        }, MODULE)
    );

    expect(problems).toEqual([]);
    expect(Object.keys(seen)).toHaveLength(42);
    expect(seen).toEqual(dateSamples());
});

test('base/colour check knows a role with a value from one without @engines', async ({ stage }) => {
    expect(await messagesFor(stage, 'primary')).toEqual([]);
    expect(await messagesFor(stage, 'brand')).toEqual([]);
    expect(await messagesFor(stage, 'forgotten')).toEqual([
        expect.stringContaining('the colour "forgotten" has no value')
    ]);
});
