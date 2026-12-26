/** The moving light with the keyboard alone: Space holds it, and where nothing moves there is no control. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** Whether the light runs. */
const lightOf = (panel: Locator): Promise<string> =>
    panel.evaluate((element) => {
        const { animationName, animationPlayState } = getComputedStyle(element, '::before');
        if (animationName === 'none') return 'none';
        return animationPlayState.includes('running') ? 'running' : 'paused';
    });

test.describe('panel-aurora/ by keyboard @engines', () => {
    test('Tab goes through the content, then to the control, and Space holds the light', async ({
        page
    }) => {
        const stage = await openExample(page, 'panel-aurora/panel-aurora-regular-default', {
            region: 'drifting'
        });
        const panel = stage.locator('.panel-aurora');
        const control = stage.getByRole('checkbox', { name: 'Pause the moving light' });
        await expect.poll(() => lightOf(panel)).toBe('running');

        for (const name of ['Start free', 'Watch the tour']) {
            await page.keyboard.press('Tab');
            await expect(stage.getByRole('link', { name })).toBeFocused();
            // The light rests while somebody reads.
            await expect.poll(() => lightOf(panel)).toBe('paused');
        }

        await page.keyboard.press('Tab');
        await expect(control).toBeFocused();
        await expect(control).not.toHaveCSS('outline-style', 'none');
        await expect.poll(() => lightOf(panel)).toBe('running');

        await page.keyboard.press('Space');
        await expect(control).toBeChecked();
        await expect.poll(() => lightOf(panel)).toBe('paused');

        await page.keyboard.press('Space');
        await expect(control).not.toBeChecked();
        await expect.poll(() => lightOf(panel)).toBe('running');
    });

    test('`v-model:paused`: the control and a button of the app hold the same light', async ({
        page
    }) => {
        const stage = await openExample(page, 'panel-aurora/vue-pause');
        const panel = stage.locator('.panel-aurora');
        const control = stage.getByRole('checkbox', { name: 'Pause the sky' });
        const held = stage.getByLabel('Paused');
        const button = stage.getByRole('button', { name: 'Hold all motion' });

        await page.keyboard.press('Tab');
        await expect(control).toBeFocused();
        await page.keyboard.press('Space');
        await expect(held).toHaveText('true');
        await expect(button).toHaveAttribute('aria-pressed', 'true');

        await page.keyboard.press('Tab');
        await expect(button).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(held).toHaveText('false');
        await expect(control).not.toBeChecked();
        await expect.poll(() => lightOf(panel)).toBe('running');
    });

    test('with reduced motion: no light that moves, no control, no stop', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const stage = await openExample(page, 'panel-aurora/panel-aurora-regular-default', {
            region: 'drifting'
        });

        expect(await lightOf(stage.locator('.panel-aurora'))).toBe('none');
        await expect(stage.locator('.panel-pause')).toBeHidden();

        for (const name of ['Start free', 'Watch the tour']) {
            await page.keyboard.press('Tab');
            await expect(stage.getByRole('link', { name })).toBeFocused();
        }
        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
    });

    test('disabled: the link is reached, the control is not', async ({ page }) => {
        const stage = await openExample(page, 'panel-aurora/ours-states', { region: 'disabled' });

        await page.keyboard.press('Tab');
        await expect(stage.getByRole('link', { name: 'Open the archive' })).toBeFocused();
        await page.keyboard.press('Tab');
        await expect(stage.locator(':focus')).toHaveCount(0);
        await expect(stage.locator('.panel-pause')).toBeHidden();
    });
});
