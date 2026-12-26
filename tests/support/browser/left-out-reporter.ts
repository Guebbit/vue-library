/**
 * Names the browsers `VISUAL_BROWSERS` left out, as the last line of a run: green in two engines is
 * not green in three. https://playwright.dev/docs/api/class-reporter
 */
import type { Reporter } from '@playwright/test/reporter';
import { BROWSERS, chosenBrowsers } from './projects';

/** Prints nothing when every browser was there. */
export default class LeftOutReporter implements Reporter {
    /** After every other reporter has had its last word. */
    onExit(): Promise<void> {
        const chosen = chosenBrowsers(process.env);
        const leftOut = BROWSERS.filter((name) => !chosen.includes(name));
        if (leftOut.length > 0)
            process.stdout.write(`\nLeft out by VISUAL_BROWSERS: ${leftOut.join(', ')}\n`);
        return Promise.resolve();
    }

    /** Playwright adds a reporter of its own when none prints. */
    printsToStdio(): boolean {
        return false;
    }
}
