/** The cyberpunk button with the keyboard alone, its glitch, and its name. */
import type { Locator } from '@playwright/test';
import { expect, openExample, test } from '../../support/browser/index';

/** The animation of the second word: the glitch, or `none`. */
const glitch = (button: Locator): Promise<string> =>
    button.evaluate((root) => getComputedStyle(root, '::after').animationName);

test('button-cyberpunk/button-cyberpunk-default#default', async ({ page }) => {
    const stage = await openExample(page, 'button-cyberpunk/button-cyberpunk-default', {
        region: 'default'
    });
    // The second word is not in the name, at rest and engaged.
    const button = stage.getByRole('button', { name: 'Lorem Ipsum', exact: true });
    expect(await glitch(button)).toBe('none');

    await page.keyboard.press('Tab');
    await expect(button).toBeFocused();
    await expect(button).toHaveCSS('outline-style', 'solid');
    expect(await glitch(button)).toBe('button-cyberpunk-glitch');

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(button).toBeFocused();
    expect(await glitch(button)).toBe('none');
});

test('button-cyberpunk/button-cyberpunk-default#disabled', async ({ page }) => {
    const stage = await openExample(page, 'button-cyberpunk/button-cyberpunk-default', {
        region: 'disabled'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('button')).not.toBeFocused();
});

test('button-cyberpunk/button-cyberpunk-default#link', async ({ page }) => {
    const stage = await openExample(page, 'button-cyberpunk/button-cyberpunk-default', {
        region: 'link'
    });

    await page.keyboard.press('Tab');
    await expect(stage.getByRole('link', { name: 'Link', exact: true })).toBeFocused();
});

test('button-cyberpunk/vue-toggle', async ({ page }) => {
    const stage = await openExample(page, 'button-cyberpunk/vue-toggle');
    const toggle = stage.getByRole('button', { name: 'Broadcast', exact: true });

    await page.keyboard.press('Tab');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(await glitch(toggle)).toBe('none');
    await page.keyboard.press('Space');
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(stage.locator('output')).toHaveText('true');
    expect(await glitch(toggle)).toBe('button-cyberpunk-glitch');
    await page.keyboard.press('Enter');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(stage.locator('output')).toHaveText('false');
    expect(await glitch(toggle)).toBe('none');
});

// Red as soon as css-ui hides the word from the name. Then take out `slot-text.ts` with its warning,
// and the folder's exceptions.
test('button-cyberpunk/ of css-ui itself still has the second word in its name', async ({
    page
}) => {
    const stage = await openExample(page, 'button-cyberpunk/vue-toggle');

    await stage.evaluate((root) => {
        const button = document.createElement('button');
        button.className = 'button-cyberpunk';
        button.dataset.flickerText = 'no signal';
        button.textContent = 'Enter city';
        root.append(button);
    });

    await expect(
        stage.getByRole('button', { name: 'Enter city no signal', exact: true })
    ).toBeVisible();
});
