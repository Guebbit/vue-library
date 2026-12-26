/**
 * @module
 * The file controls for a real browser: drawn on a server first, so that a test can choose before
 * the page's script runs, with an app that ignores one event, changes its list in place, stops the
 * controls and takes rows away by itself.
 */
import { createApp, createSSRApp, defineComponent, h, nextTick, reactive } from 'vue';
import {
    UiInputUpload,
    UiInputUploadAvatar,
    UiInputUploadList,
    UiInputUploadZone,
    type UploadItem
} from '../../../src/components/input-upload/index';

/** A picture nobody can draw. */
const DEAD = 'data:image/png;base64,AAAA';

/** A value as code without types hands it over. */
const asLoose = (value: unknown) => value as null;

/** What the app holds. */
const createState = () =>
    reactive({
        one: null as File | null,
        many: [] as File[],
        kept: new File(['first'], 'first.txt'),
        picture: null as File | null,
        refused: [] as string[],
        stopped: 'no',
        rows: [1, 2, 3].map((id): UploadItem => ({
            id,
            name: `row-${id}.pdf`,
            status: id === 2 ? 'error' : 'done'
        })),
        isShown: true
    });

type State = ReturnType<typeof createState>;

/** The state of the page that is awake now. */
let live: State | undefined;

/** The page's app. */
const Sample = defineComponent({
    setup() {
        const state = createState();
        live = state;
        return () => (
            <form>
                <UiInputUpload label="One" name="one" v-model={state.one} />
                <UiInputUploadZone
                    label="Many"
                    name="many"
                    multiple
                    accept=".pdf"
                    v-model={state.many}
                    onRefuse={(files) => {
                        state.refused = files.map(({ file, reason }) => `${file.name} ${reason}`);
                    }}
                />
                {/* An app that shows one file and hears no other. */}
                <UiInputUpload
                    label="Ignored"
                    name="ignored"
                    modelValue={null}
                    onUpdate:modelValue={() => {}}
                />
                <UiInputUpload label="Kept" name="kept" v-model={state.kept} />
                <UiInputUpload label="Folder" name="folder" multiple webkitdirectory />
                <fieldset disabled={state.stopped === 'fieldset'}>
                    <UiInputUploadZone
                        label="Stopped"
                        name="stopped"
                        disabled={state.stopped === 'disabled'}
                        loading={state.stopped === 'loading'}
                    />
                </fieldset>
                {state.isShown && (
                    <UiInputUploadAvatar
                        label="Picture"
                        name="picture"
                        src={DEAD}
                        initials="ID"
                        v-model={state.picture}
                    />
                )}
                <UiInputUploadList items={state.rows} onRemove={() => {}} onRetry={() => {}} />
                <input aria-label="Elsewhere" />
                <button type="reset">Start again</button>
            </form>
        );
    }
});

/** The page as a server sends it. Called in Node, never in the browser. */
export const uploadsHtml = async (): Promise<string> => {
    const { renderToString } = await import('vue/server-renderer');
    return renderToString(createSSRApp(Sample));
};

/** The element the tests draw in. */
const stage = (): HTMLElement =>
    document.querySelector<HTMLElement>('[data-testid="fixture-root"]')!;

/**
 * Puts the server's page on the stage, without its script.
 *
 * @param html - what `uploadsHtml` gave
 */
export const placeUploads = (html: string): void => {
    stage().innerHTML = html;
};

/** Runs the page's script. */
export const wakeUploads = async (): Promise<void> => {
    createSSRApp(Sample).mount(stage());
    await nextTick();
};

/**
 * Draws controls that got a value of the wrong shape, as an app in plain JavaScript may give.
 *
 * @returns what was said about it on the console
 */
export const showWrongShapes = (): string[] => {
    const said: string[] = [];
    const target: Pick<Console, 'warn'> = console;
    const print = target.warn;
    target.warn = (text: string) => said.push(text);
    const [a, b] = ['a.txt', 'b.txt'].map((name) => new File(['x'], name));
    createApp(() => [
        h(UiInputUpload, { label: 'A list', modelValue: asLoose([a, b]) }),
        h(UiInputUploadZone, { label: 'A list in a zone', modelValue: asLoose([a, b]) }),
        h(UiInputUpload, { label: 'One', multiple: true, modelValue: asLoose(b) }),
        h(UiInputUpload, { label: 'Holes', multiple: true, modelValue: asLoose([null, a]) })
    ]).mount(stage());
    target.warn = print;
    return said;
};

/** What the app does by itself, by name. */
const ACTIONS = {
    /** In place, as an app does with its own list. */
    takeFirst: (state: State) => state.many.shift(),
    setOne: (state: State) => {
        state.one = new File(['by code'], 'code.txt');
    },
    emptyOne: (state: State) => {
        state.one = null;
    },
    disable: (state: State) => {
        state.stopped = 'disabled';
    },
    load: (state: State) => {
        state.stopped = 'loading';
    },
    disableFieldset: (state: State) => {
        state.stopped = 'fieldset';
    },
    free: (state: State) => {
        state.stopped = 'no';
    },
    dropRow: (state: State) => state.rows.splice(1, 1),
    dropRows: (state: State) => {
        state.rows = [];
    },
    sendAgain: (state: State) => {
        state.rows[1].status = 'waiting';
    },
    hidePicture: (state: State) => {
        state.isShown = false;
    }
};

export type UploadAction = keyof typeof ACTIONS;

/** Lets the app act, and waits until the page shows it. */
export const actOnUploads = async (action: UploadAction): Promise<void> => {
    if (live) ACTIONS[action](live);
    await nextTick();
};

/** The names of what the app holds under a name of the form. */
export const heldNames = (name: 'one' | 'many' | 'kept' | 'picture'): string[] =>
    [live?.[name] ?? []].flat().map((file) => file.name);

/** What was refused last. */
export const refusedNames = (): string[] => [...(live?.refused ?? [])];
