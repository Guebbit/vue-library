/**
 * @module
 * Every component that opens a box, in a view that `<KeepAlive>` puts aside and brings back.
 */
import {
    computed,
    createApp,
    defineComponent,
    h,
    KeepAlive,
    nextTick,
    type Ref,
    ref,
    type VNode
} from 'vue';
import { UiDialog } from '../../../src/components/dialog/index';
import { UiDialogEnvelope } from '../../../src/components/dialog-envelope/index';
import { UiDisclosure } from '../../../src/components/disclosure/index';
import { UiDisclosureFold } from '../../../src/components/disclosure-fold/index';
import { UiDropdown, UiDropdownItem } from '../../../src/components/dropdown/index';
import { UiDropdownSigns } from '../../../src/components/dropdown-signs/index';
import { UiInputSelectList } from '../../../src/components/input-select/index';
import { UiInputUploadZone } from '../../../src/components/input-upload/index';
import { UiPopover } from '../../../src/components/popover/index';
import { UiPopoverComic } from '../../../src/components/popover-comic/index';

const OPTIONS = [1, 2].map((value) => ({ value, label: `Row ${value}` }));

/** The button a popover stands at. */
const opener = () => h('button', { type: 'button', popovertarget: 'kept' }, 'Open');

/** Each box, with its `open` held by the page. */
const KINDS = {
    popover: (open) => [
        opener(),
        <UiPopover id="kept" v-model:open={open.value}>
            Text
        </UiPopover>
    ],
    'popover-comic': (open) => [
        opener(),
        <UiPopoverComic id="kept" v-model:open={open.value}>
            Text
        </UiPopoverComic>
    ],
    tooltip: (open) => [
        opener(),
        <UiPopover id="kept" tooltip v-model:open={open.value}>
            Text
        </UiPopover>
    ],
    dropdown: (open) => [
        opener(),
        <UiDropdown id="kept" v-model:open={open.value}>
            <UiDropdownItem href="#a">One</UiDropdownItem>
        </UiDropdown>
    ],
    'dropdown-signs': (open) => [
        opener(),
        <UiDropdownSigns id="kept" v-model:open={open.value}>
            <UiDropdownItem href="#a">One</UiDropdownItem>
        </UiDropdownSigns>
    ],
    dialog: (open) => [
        <UiDialog title="Title" v-model:open={open.value}>
            Text
        </UiDialog>
    ],
    'dialog that is not modal': (open) => [
        <UiDialog title="Title" nonModal closedby="any" v-model:open={open.value}>
            Text
        </UiDialog>
    ],
    'dialog-envelope': (open) => [
        <UiDialogEnvelope title="Title" v-model:open={open.value}>
            Text
        </UiDialogEnvelope>
    ],
    disclosure: (open) => [
        <UiDisclosure label="Title" v-model:open={open.value}>
            Text
        </UiDisclosure>
    ],
    'disclosure-fold': (open) => [
        <UiDisclosureFold label="Title" v-model:open={open.value}>
            {{ panels: () => [<div>One</div>, <div>Two</div>, <div>Three</div>] }}
        </UiDisclosureFold>
    ],
    'list as details': (open) => [
        <UiInputSelectList label="List" options={OPTIONS} v-model:open={open.value} />
    ],
    'list as popover': (open) => [
        <UiInputSelectList label="List" popover options={OPTIONS} v-model:open={open.value} />
    ]
} satisfies Record<string, (open: Ref<boolean>) => VNode[]>;

/** One of the boxes. */
export type KeptKind = keyof typeof KINDS;

/** What the box is and what the app thinks it is, at one moment. */
interface Moment {
    /** The element is open. */
    isOpen: boolean;
    /** The app's `v-model:open`. */
    held: boolean;
}

/** What happened to a box. */
export interface KeptResult {
    opened: Moment;
    /** Listeners on the page while the view was away, beyond those from before it was drawn. */
    leftListening: string[];
    back: Moment;
    /** The app has set `open` to `false` and to `true` again. */
    again: Moment;
}

/** The element the tests draw in. */
const stage = (): HTMLElement =>
    document.querySelector<HTMLElement>('[data-testid="fixture-root"]')!;

/** The native events of an opening come a moment later. */
const settle = async (): Promise<void> => {
    await nextTick();
    await new Promise((resolve) => {
        setTimeout(resolve, 60);
    });
};

/** Counts what listens on the document from now on. */
const watchListeners = (): { left: () => string[]; stop: () => void } => {
    const { addEventListener: add, removeEventListener: remove } = document;
    let listening: { type: string; listener: unknown }[] = [];
    document.addEventListener = (type: string, listener: never, options?: never) => {
        // A browser takes the same listener once.
        if (listening.every((one) => !(one.type === type && one.listener === listener)))
            listening.push({ type, listener });
        add.call(document, type, listener, options);
    };
    document.removeEventListener = (type: string, listener: never, options?: never) => {
        const at = listening.findIndex((one) => one.type === type && one.listener === listener);
        listening = listening.filter((_, index) => index !== at);
        remove.call(document, type, listener, options);
    };
    return {
        left: () => listening.map(({ type }) => type),
        stop: () => {
            document.addEventListener = add;
            document.removeEventListener = remove;
        }
    };
};

/** What the box is now, and what the app holds. */
const look = (open: Ref<boolean>): Moment => ({
    isOpen: stage().querySelector(':popover-open, dialog[open], details[open]') !== null,
    held: open.value
});

/**
 * Opens a box, goes to another view and comes back.
 *
 * @param kind - which box
 */
export const keepAndReturn = async (kind: KeptKind): Promise<KeptResult> => {
    const listeners = watchListeners();
    const open = ref(false);
    const isHere = ref(true);
    const View = defineComponent({ render: () => h('section', KINDS[kind](open)) });
    const app = createApp(() => h(KeepAlive, () => (isHere.value ? h(View) : undefined)));
    app.mount(stage());
    open.value = true;
    await settle();
    const opened = look(open);
    isHere.value = false;
    await settle();
    const leftListening = listeners.left();
    isHere.value = true;
    await settle();
    const back = look(open);
    open.value = false;
    await settle();
    open.value = true;
    await settle();
    const again = look(open);
    app.unmount();
    listeners.stop();
    return { opened, leftListening, back, again };
};

/**
 * Opens a box the app keeps open whatever it is told, goes to another view and comes back.
 *
 * @param kind - which box
 * @returns whether it is open while the view is there, and when the view is back
 */
export const keepRefusing = async (kind: KeptKind): Promise<boolean[]> => {
    const isAsked = ref(false);
    const open = computed({ get: () => isAsked.value, set: () => undefined });
    const isHere = ref(true);
    const View = defineComponent({ render: () => h('section', KINDS[kind](open)) });
    const app = createApp(() => h(KeepAlive, () => (isHere.value ? h(View) : undefined)));
    app.mount(stage());
    isAsked.value = true;
    await settle();
    const before = look(open).isOpen;
    isHere.value = false;
    await settle();
    isHere.value = true;
    await settle();
    const after = look(open).isOpen;
    app.unmount();
    return [before, after];
};

/**
 * Puts a file zone aside and brings it back: how many hear a paste on the page each time.
 *
 * @returns while it is there, while it is away, and back again
 */
export const keepZone = async (): Promise<number[]> => {
    const listeners = watchListeners();
    const isHere = ref(true);
    const app = createApp(() =>
        h(KeepAlive, () => (isHere.value ? h(UiInputUploadZone, { label: 'Files' }) : undefined))
    );
    app.mount(stage());
    const counts: number[] = [];
    for (const isNow of [true, false, true]) {
        isHere.value = isNow;
        await settle();
        counts.push(listeners.left().filter((type) => type === 'paste').length);
    }
    app.unmount();
    listeners.stop();
    return counts;
};
