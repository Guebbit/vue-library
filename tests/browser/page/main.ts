/**
 * The page the browser tests draw in. It loads css-ui whole and our source, and draws one thing at
 * a time: a text of css-ui's html, or a region of an example. What to draw it is told by
 * `tests/support/browser/stage.ts`.
 */
import '@guebbit/css-ui/dist/css-ui.css';
import '@guebbit/css-ui/dist/roles.css';
import '../../../docs/theme/roles.css';
import './stage.css';
import { examples } from 'virtual:vue-ui-examples';
import type { App } from 'vue';
import type { Controls } from '../../../docs/examples/types';
import { createExampleApp } from '../../support/examples/app';
import { playgroundProps } from '../../support/examples/playground';

/** What to draw. */
export interface DrawRequest {
    /** Html as it stands, or the key of an example: `button/button-tonal-default#icon`. */
    content: { html: string; style: string } | { example: string };
    surface: 'light' | 'dark';
    /** Stops every animation at the same moment, so that two pictures can be compared. */
    frozen: boolean;
}

/** What the page offers the tests. */
export interface StagePage {
    /** Draws, and answers once pictures are decoded. Gives the addresses of missing ones. */
    draw(request: DrawRequest): Promise<string[]>;
    /** Empties the stage. Gives the tags of what the example left behind in `<body>`. */
    clear(): Promise<string[]>;
}

/** Where every animation is stopped, in milliseconds: at 0 several components draw nothing. */
const FREEZE_AT = 600;

const root = document.querySelector<HTMLElement>('[data-testid="fixture-root"]')!;

const ownStyle = document.createElement('style');

document.head.append(ownStyle);

const bodyChildren = new Set(document.body.children);

const controls = import.meta.glob<{ default: Controls }>('/docs/examples/*/controls.ts');

let app: App | undefined;

/** A pixel in the corner of the window, there only while `twoFrames` waits. */
const dot = document.createElement('i');

dot.style.cssText =
    'position: fixed; right: 0; bottom: 0; width: 1px; height: 1px; background: red';

/**
 * Resolves after two frames: the first one lays out, the second one has painted. Chromium holds back
 * a frame that shows nothing new, so the dot comes with the first and goes with the second.
 */
const twoFrames = (): Promise<void> =>
    new Promise((resolve) => {
        document.documentElement.append(dot);
        requestAnimationFrame(() => {
            dot.remove();
            requestAnimationFrame(() => resolve());
        });
    });

/** Stops the animations. One that follows the scroll has no time to stop at, and would throw. */
const freeze = (): void => {
    for (const animation of document.getAnimations()) {
        if (animation.timeline !== document.timeline) continue;
        animation.pause();
        animation.currentTime = FREEZE_AT;
    }
};

/** Empties the stage, and gives what the example left behind. */
const clear = async (): Promise<string[]> => {
    app?.unmount();
    app = undefined;
    root.replaceChildren();
    ownStyle.textContent = '';
    await twoFrames();
    const left = [...document.body.children].filter((element) => !bodyChildren.has(element));
    for (const element of left) element.remove();
    return left.map((element) => element.outerHTML.slice(0, 120));
};

/** Gets everything that takes time ready, and gives the function that then draws at once. */
const prepare = async (content: DrawRequest['content']): Promise<() => void> => {
    if ('html' in content)
        return () => {
            ownStyle.textContent = content.style;
            root.innerHTML = content.html;
        };
    if (!(content.example in examples)) throw new Error(`There is no example "${content.example}"`);
    const { style, load } = examples[content.example];
    const [{ default: component }, props] = await Promise.all([
        load(),
        playgroundProps(content.example, controls)
    ]);
    const next = await createExampleApp(component, props);
    return () => {
        ownStyle.textContent = style;
        app = next;
        next.mount(root);
    };
};

const draw = async ({ content, surface, frozen }: DrawRequest): Promise<string[]> => {
    const show = await prepare(content);
    if (root.hasChildNodes()) await clear();
    const page = document.documentElement;
    page.classList.toggle('dark', surface === 'dark');
    page.toggleAttribute('data-frozen', frozen);
    scrollTo(0, 0);
    // In one step: an animation stopped a frame later shows another moment.
    show();
    if (frozen) freeze();

    const missing: string[] = [];
    await Promise.all(
        [...root.querySelectorAll('img')].map((image) =>
            image.decode().catch(() => missing.push(image.getAttribute('src') ?? 'no src'))
        )
    );
    await twoFrames();
    // Those that started on mount.
    if (frozen) freeze();
    await twoFrames();
    return missing;
};

declare global {
    var stage: StagePage;
}

globalThis.stage = { draw, clear };
