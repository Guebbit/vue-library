/** A row of plans with the keyboard alone: the buttons are the stops, and each engages its plan. */
import { expect, openExample, test } from '../../support/browser/index';

const EXAMPLE = 'card-pricing/card-pricing-plans-primary';

test(`${EXAMPLE}#plans`, async ({ page }) => {
    const stage = await openExample(page, EXAMPLE, { region: 'plans' });
    const plans = stage.locator('.card-pricing');
    await expect(plans).toHaveCount(3);
    /** What an engaged plan changes: the line of a quiet one, the fill of the featured one. */
    const looks = () =>
        plans.evaluateAll((all) =>
            all.map((plan) => {
                const { borderTopColor, backgroundColor } = getComputedStyle(plan);
                return `${borderTopColor} on ${backgroundColor}`;
            })
        );
    const atRest = await looks();

    for (const [index, name] of ['Start free', 'Try it for 14 days', 'Talk to us'].entries()) {
        await page.keyboard.press('Tab');
        const button = stage.getByRole('button', { name });
        await expect(button).toBeFocused();
        await expect(button).toHaveCSS('outline-style', 'solid');
        await expect
            .poll(async () => {
                const now = await looks();
                return now.map((look, at) => look !== atRest[at]);
            })
            .toEqual([0, 1, 2].map((at) => at === index));
    }

    await page.keyboard.press('Tab');
    await expect(stage.locator(':focus')).toHaveCount(0);
    await expect.poll(looks).toEqual(atRest);
});
