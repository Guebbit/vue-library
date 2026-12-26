/**
 * A slot written by hand, with a fault in it: its place says so in words, and the component lives on,
 * also while its box is open.
 */
import { expect, type FrameLocator, type Page, test } from '@playwright/test';
import { openStory } from './preview';

/** A text, and a piece of what its place says. */
const FAULTS: Record<string, [text: string, words: RegExp]> = {
    'a name nobody knows': ['{{ nope }}', /nope is not defined/],
    'a wrong expression': ['{{ a b }}', /Error/],
    'a tag without its end': ['<b>open', /end tag/],
    'a fault in a component inside': ['<UiCard>{{ nope }}</UiCard>', /nope is not defined/],
    'a fault in a prop inside': [
        '<UiButton :label="nope.what">Go</UiButton>',
        /nope is not defined/
    ]
};

const write = (page: Page, text: string): Promise<void> =>
    page.locator('#control-slot_default').fill(text);

/** Whether Storybook shows its page of errors in the place of the story. */
const errorPage = (story: FrameLocator): Promise<number> =>
    story.locator('body.sb-show-errordisplay').count();

/** The components, each with how its box opens, and what says that it still works. */
const SUBJECTS = [
    {
        name: 'Card',
        id: 'card--playground-card',
        root: '.card',
        open: async () => {},
        works: async (story: FrameLocator) => {
            await expect(story.locator('.card').first()).toBeVisible();
        }
    },
    {
        name: 'Dialog, open',
        id: 'dialog--playground-dialog',
        root: '.dialog',
        open: async (story: FrameLocator) => {
            await story.getByRole('button', { name: 'Open the dialog' }).click();
            await expect(story.locator('dialog')).toBeVisible();
        },
        works: async (story: FrameLocator) => {
            await story.getByRole('button', { name: 'Fine' }).click();
            await expect(story.locator('dialog')).toBeHidden();
            await story.getByRole('button', { name: 'Open the dialog' }).click();
            await expect(story.locator('dialog')).toBeVisible();
        }
    },
    {
        name: 'Dropdown, open',
        id: 'dropdown--playground-dropdown',
        root: '.dropdown',
        open: async (story: FrameLocator) => {
            await story.getByRole('button', { name: 'Photo' }).click();
            await expect(story.locator('.dropdown')).toBeVisible();
        },
        works: async (story: FrameLocator) => {
            await story.getByRole('button', { name: 'Photo' }).click();
            await expect(story.locator('.dropdown')).toBeHidden();
            await story.getByRole('button', { name: 'Photo' }).click();
            await expect(story.locator('.dropdown')).toBeVisible();
        }
    }
];

for (const { name, id, root, open, works } of SUBJECTS)
    test(`${name}: a fault in a slot stands in its place, and goes with its cure`, async ({
        page
    }) => {
        const story = await openStory(page, id);
        await open(story);
        const fault = story.locator(`${root} .slot-fault`);
        for (const [text, words] of Object.values(FAULTS)) {
            await write(page, text);

            await expect(fault).toHaveText(words);
            expect(await errorPage(story)).toBe(0);

            await write(page, '<b class="cured">All is well</b>');

            await expect(story.locator(`${root} .cured`)).toBeVisible();
            await expect(fault).toHaveCount(0);
        }
        await works(story);
    });
