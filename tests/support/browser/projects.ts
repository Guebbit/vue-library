/**
 * @module
 * Which browsers run what, from the environment: the part of `playwright.config.ts` that has rules
 * of its own.
 *
 * - `VISUAL_CHROMIUM=<path>`: this Chromium instead of Playwright's own.
 * - `VISUAL_WEBKIT=container`: WebKit from Playwright's Docker image, where it cannot start here.
 * - `VISUAL_BROWSERS=chromium,firefox`: only these; the others are named at the end of the run.
 * - `VISUAL_PORT=<number>`: where the page is served. WebKit's container takes the next one.
 */
import { devices, type PlaywrightTestConfig, type Project } from '@playwright/test';

/** The three engines, by project name. */
export const BROWSERS = ['chromium', 'firefox', 'webkit'] as const;

/** One engine. */
export type BrowserName = (typeof BROWSERS)[number];

/** The variables of the module comment, as `process.env` holds them. */
export type VisualEnvironment = Partial<Record<string, string>>;

/** The folders whose browser tests run in all three engines: native controls differ. */
export const FORM_FOLDERS = ['field', 'input', 'input-choice', 'input-select', 'input-upload'];

/**
 * What Firefox and WebKit run: the form folders, and any test with `@engines` in its title. A title
 * is `input/input-default#text`, with the project and the file before it.
 */
export const ENGINES_ONLY = new RegExp(String.raw`(?:^|\s)(?:${FORM_FOLDERS.join('|')})/|@engines`);

/** The window of every drawing. */
export const STAGE_CONTEXT = {
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    contextOptions: { reducedMotion: 'no-preference' }
} as const;

/** Where the page is served when `VISUAL_PORT` is not set. */
const DEFAULT_PORT = 4327;

/**
 * Reads the port.
 *
 * @param environment - `process.env`
 * @throws {Error} when it is no port
 */
export const portOf = (environment: VisualEnvironment): number => {
    const { VISUAL_PORT } = environment;
    const port = Number(VISUAL_PORT || DEFAULT_PORT);
    if (!Number.isInteger(port) || port < 1 || port > 65_534)
        throw new Error(`VISUAL_PORT="${VISUAL_PORT ?? ''}" is no port`);
    return port;
};

/**
 * The address of the page the tests draw in.
 *
 * @param environment - `process.env`
 */
export const pageUrl = (environment: VisualEnvironment): string =>
    `http://127.0.0.1:${portOf(environment)}/tests/browser/page/index.html`;

/**
 * Reads which browsers run.
 *
 * @param environment - `process.env`
 * @throws {Error} on a name that is no browser, or none at all
 */
export const chosenBrowsers = (environment: VisualEnvironment): readonly BrowserName[] => {
    const { VISUAL_BROWSERS } = environment;
    if (!VISUAL_BROWSERS) return BROWSERS;
    const names = VISUAL_BROWSERS.split(',').map((name) => name.trim());
    const unknown = names.filter((name) => !(BROWSERS as readonly string[]).includes(name));
    if (unknown.length > 0)
        throw new Error(
            `VISUAL_BROWSERS names "${unknown.join('", "')}": write any of ${BROWSERS.join(', ')}, with commas`
        );
    return BROWSERS.filter((name) => names.includes(name));
};

/**
 * Whether WebKit runs in the container.
 *
 * @param environment - `process.env`
 * @throws {Error} on any other value than `container`
 */
export const isWebkitInContainer = (environment: VisualEnvironment): boolean => {
    const { VISUAL_WEBKIT } = environment;
    if (VISUAL_WEBKIT && VISUAL_WEBKIT !== 'container')
        throw new Error(`VISUAL_WEBKIT="${VISUAL_WEBKIT}": the only value is \`container\``);
    return VISUAL_WEBKIT === 'container' && chosenBrowsers(environment).includes('webkit');
};

/**
 * What each engine adds to the common settings. Chromium and Firefox draw a frame as soon as they
 * can, not sixty times a second: each drawing waits for six. WebKit has no such setting.
 */
const settingsOf = (name: BrowserName, environment: VisualEnvironment): Project => {
    const { VISUAL_CHROMIUM } = environment;
    if (name === 'chromium')
        return {
            use: {
                ...devices['Desktop Chrome'],
                ...STAGE_CONTEXT,
                launchOptions: {
                    args: ['--disable-frame-rate-limit'],
                    ...(VISUAL_CHROMIUM && { executablePath: VISUAL_CHROMIUM })
                }
            }
        };
    const engine: Project = { grep: ENGINES_ONLY, testIgnore: '**/snapshots.spec.ts' };
    if (name === 'firefox')
        return {
            ...engine,
            use: {
                ...devices['Desktop Firefox'],
                ...STAGE_CONTEXT,
                launchOptions: { firefoxUserPrefs: { 'layout.frame_rate': 0 } }
            }
        };
    return {
        ...engine,
        use: {
            ...devices['Desktop Safari'],
            ...STAGE_CONTEXT,
            ...(isWebkitInContainer(environment) && {
                connectOptions: {
                    wsEndpoint: `ws://127.0.0.1:${portOf(environment) + 1}/`,
                    // The page's server listens on this computer, not in the container.
                    exposeNetwork: '<loopback>'
                }
            })
        }
    };
};

/**
 * The projects of the Playwright config.
 *
 * @param environment - `process.env`
 */
export const createProjects = (
    environment: VisualEnvironment
): NonNullable<PlaywrightTestConfig['projects']> =>
    chosenBrowsers(environment).map((name) => ({ name, ...settingsOf(name, environment) }));
