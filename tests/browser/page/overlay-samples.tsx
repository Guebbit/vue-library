/**
 * @module
 * Small pages with boxes that open: what an app does with them and no example shows. Each is drawn
 * by its name; the test then uses it as a person would, and reads what the app was told.
 */
import { computed, createApp, h, reactive, ref, type Ref, type VNode } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import { UiButton } from '../../../src/components/button/index';
import { UiDialog } from '../../../src/components/dialog/index';
import { UiDialogEnvelope } from '../../../src/components/dialog-envelope/index';
import { UiDisclosure } from '../../../src/components/disclosure/index';
import { UiDisclosureFold } from '../../../src/components/disclosure-fold/index';
import { UiDropdown, UiDropdownItem } from '../../../src/components/dropdown/index';
import { UiDropdownSigns } from '../../../src/components/dropdown-signs/index';
import { UiInputSelectList } from '../../../src/components/input-select/index';
import { UiPopover } from '../../../src/components/popover/index';
import { UiPopoverComic } from '../../../src/components/popover-comic/index';

/** What the tests read and change while a page is drawn. */
export interface OverlayPage {
    /** What the app was told, and what the box did, in order. */
    log: string[];
    state: {
        isOpen: boolean;
        isSecondOpen: boolean;
        isRefusing: boolean;
        isOff: boolean;
        isThere: boolean;
    };
}

declare global {
    var overlayPage: OverlayPage;
}

/** A box whose `open` the page holds. */
type Box = (open: Ref<boolean>, log: string[]) => VNode[];

const entries = () => [
    <UiDropdownItem href="#a">One</UiDropdownItem>,
    <UiDropdownItem href="#b">Two</UiDropdownItem>
];

const popoverButton = () => h('button', { type: 'button', popovertarget: 'box' }, 'Open');

/** The field a user is writing in. */
const field = () => <input aria-label="Name" />;

const OPTIONS = [1, 2].map((value) => ({ value, label: `Row ${value}` }));

/** A list taller than a small dialog. */
const MANY = [1, 2, 3, 4, 5, 6, 7, 8].map((value) => ({ value, label: `Row ${value}` }));

/** Every box: opened by "Open", or by its own summary. */
const BOXES = {
    popover: (open) => [
        popoverButton(),
        <UiPopover id="box" v-model:open={open.value}>
            {field()}
        </UiPopover>
    ],
    'popover-comic': (open) => [
        popoverButton(),
        <UiPopoverComic id="box" v-model:open={open.value}>
            {field()}
        </UiPopoverComic>
    ],
    dropdown: (open) => [
        popoverButton(),
        <UiDropdown id="box" v-model:open={open.value}>
            {entries()}
        </UiDropdown>
    ],
    'dropdown-signs': (open) => [
        popoverButton(),
        <UiDropdownSigns id="box" v-model:open={open.value}>
            {entries()}
        </UiDropdownSigns>
    ],
    dialog: (open, log) => [
        <button type="button" onClick={() => (open.value = true)}>
            Open
        </button>,
        <UiDialog
            id="box"
            title="Title"
            formScope="actions"
            closedby="any"
            v-model:open={open.value}
            onClose={(value) => log.push(`close ${value}`)}
        >
            {{
                default: field,
                actions: () => (
                    <UiButton type="submit" value="ok">
                        Fine
                    </UiButton>
                )
            }}
        </UiDialog>
    ],
    'dialog-envelope': (open, log) => [
        <button type="button" onClick={() => (open.value = true)}>
            Open
        </button>,
        <UiDialogEnvelope
            id="box"
            title="Title"
            formScope="all"
            closedby="any"
            v-model:open={open.value}
            onClose={(value) => log.push(`close ${value}`)}
        >
            {{
                default: field,
                actions: () => (
                    <UiButton type="submit" value="ok">
                        Fine
                    </UiButton>
                )
            }}
        </UiDialogEnvelope>
    ],
    disclosure: (open) => [
        <UiDisclosure label="Open" v-model:open={open.value}>
            Text
        </UiDisclosure>
    ],
    'disclosure-fold': (open) => [
        <UiDisclosureFold label="Open" v-model:open={open.value}>
            {{ panels: () => [<div>One</div>, <div>Two</div>] }}
        </UiDisclosureFold>
    ],
    'list as details': (open) => [
        <UiInputSelectList label="Open" options={OPTIONS} v-model:open={open.value} />
    ],
    'list as popover': (open) => [
        <UiInputSelectList label="Open" popover options={OPTIONS} v-model:open={open.value} />
    ]
} satisfies Record<string, Box>;

/** One of the boxes. */
export type OverlayBox = keyof typeof BOXES;

const newPage = (): OverlayPage => ({
    log: [],
    state: reactive({
        isOpen: false,
        isSecondOpen: false,
        isRefusing: false,
        isOff: false,
        isThere: true
    })
});

const hint = (id: string, kind: 'popover' | 'popover-comic' = 'popover') =>
    h(kind === 'popover' ? UiPopover : UiPopoverComic, { id, tooltip: true }, () => 'A hint');

/** Pages with more than one box. */
const SCENES = {
    /** A button with a menu and a tooltip; beside it a popover with a field. */
    'menu and hints': () => [
        <UiButton interestfor="other" popovertarget="other">
            Other
        </UiButton>,
        hint('other', 'popover-comic'),
        <UiButton popovertarget="menu" interestfor="hint">
            Menu
        </UiButton>,
        <UiDropdown id="menu">{entries()}</UiDropdown>,
        hint('hint'),
        <UiButton popovertarget="form">Form</UiButton>,
        <UiPopover id="form" placement="end">
            {field()}
        </UiPopover>
    ],
    'hint of a button that goes': ({ state }) => [
        state.isThere && (
            <UiButton interestfor="hint" loading={state.isOff} onClick={() => (state.isOff = true)}>
                Save
            </UiButton>
        ),
        hint('hint')
    ],
    'popover of an entry': ({ state }) => [
        <UiButton popovertarget="menu">Menu</UiButton>,
        <UiDropdown id="menu">
            <UiDropdownItem popovertarget="share">Share</UiDropdownItem>
            <UiDropdownItem>Two</UiDropdownItem>
        </UiDropdown>,
        <UiPopover id="share" placement="end">
            {{
                default: field,
                actions: () => (
                    <UiButton onClick={() => (state.isSecondOpen = true)}>Delete</UiButton>
                )
            }}
        </UiPopover>,
        <UiDialog title="Sure?" v-model:open={state.isSecondOpen}>
            Text
        </UiDialog>,
        <button type="button">After</button>
    ],
    'popover of the last entry': () => [
        <UiButton popovertarget="menu">Menu</UiButton>,
        <UiDropdown id="menu">
            <UiDropdownItem>One</UiDropdownItem>
            <UiDropdownItem popovertarget="share">Share</UiDropdownItem>
        </UiDropdown>,
        <UiPopover id="share" placement="end">
            {field()}
        </UiPopover>,
        <button type="button">After</button>
    ],
    'dialog of a popover': ({ state }) => [
        <UiButton popovertarget="more">More</UiButton>,
        <UiPopover id="more" title="More">
            <UiButton onClick={() => (state.isOpen = true)}>Delete</UiButton>
        </UiPopover>,
        <UiDropdown id="list">
            <UiDropdownItem keepOpen onClick={() => (state.isOpen = true)}>
                Delete it
            </UiDropdownItem>
        </UiDropdown>,
        <UiButton popovertarget="list">List</UiButton>,
        <UiDialog title="Sure?" v-model:open={state.isOpen}>
            Text
        </UiDialog>
    ],
    'two dialogs': ({ state }) => [
        <button type="button" onClick={() => (state.isOpen = true)}>
            Open
        </button>,
        state.isThere && [
            <UiDialog title="First" v-model:open={state.isOpen}>
                <UiButton onClick={() => (state.isSecondOpen = true)}>Next</UiButton>
            </UiDialog>,
            <UiDialog title="Second" v-model:open={state.isSecondOpen}>
                <UiButton
                    onClick={() => {
                        state.isOpen = false;
                        state.isSecondOpen = false;
                    }}
                >
                    Save and close
                </UiButton>
                <UiButton onClick={() => (state.isThere = false)}>Leave</UiButton>
            </UiDialog>
        ]
    ],
    'list in a dialog': ({ state }) => [
        <UiDialog title="Trip" v-model:open={state.isOpen}>
            <UiInputSelectList label="Stops" options={MANY} popover={state.isSecondOpen} />
        </UiDialog>
    ],
    'not modal': ({ state }) => [
        <button type="button" onClick={() => (state.isOpen = !state.isOpen)}>
            Turn
        </button>,
        <UiDialog title="Any" nonModal closedby="any" v-model:open={state.isOpen}>
            {field()}
            <UiButton popovertarget="in">Inner</UiButton>
            <UiPopover id="in">Text</UiPopover>
        </UiDialog>,
        <UiDialogEnvelope
            title="Escape"
            nonModal
            closedby="closerequest"
            v-model:open={state.isSecondOpen}
        >
            {field()}
        </UiDialogEnvelope>
    ]
} satisfies Record<string, (page: OverlayPage) => (VNode | VNode[] | false)[]>;

/** One of the pages. */
export type OverlayScene = keyof typeof SCENES;

/** The element the tests draw in. */
const stage = (): HTMLElement =>
    document.querySelector<HTMLElement>('[data-testid="fixture-root"]')!;

/** Writes down each time a box really opens or closes, also when no one is told. */
const watchBoxes = (log: string[]): void => {
    document.addEventListener('beforetoggle', ({ newState }) => log.push(newState), {
        capture: true
    });
    // A `<details>` has no such event.
    new MutationObserver((changes) => {
        const details = changes.filter(({ target }) => target instanceof HTMLDetailsElement);
        for (const [at, { target, oldValue }] of details.entries()) {
            const before = oldValue !== null;
            // What it became: what the next change found, or what it is now.
            const next = details.at(at + 1);
            const after = next ? next.oldValue !== null : (target as HTMLDetailsElement).open;
            if (before !== after) log.push(after ? 'open' : 'closed');
        }
    }).observe(stage(), { attributeOldValue: true, attributeFilter: ['open'], subtree: true });
};

/**
 * Draws one box whose `open` stands in the address, as `?open=yes`: the router answers a few steps
 * after it was asked.
 *
 * @param kind - which box
 */
export const showInAddress = async (kind: OverlayBox): Promise<void> => {
    const page = newPage();
    globalThis.overlayPage = page;
    const router = createRouter({
        history: createMemoryHistory(),
        routes: [{ path: '/', component: { render: () => null } }]
    });
    await router.push('/');
    const open = computed({
        get: () => router.currentRoute.value.query.open === 'yes',
        set: (isOpen) => {
            page.log.push(`told ${isOpen}`);
            router.push({ query: isOpen ? { open: 'yes' } : {} }).catch(() => {
                page.log.push('the address did not change');
            });
        }
    });
    createApp(() => BOXES[kind](open, page.log))
        .use(router)
        .mount(stage());
    watchBoxes(page.log);
};

/**
 * Draws one box in an app that says no to its closing while `isRefusing`.
 *
 * @param kind - which box
 */
export const showRefusing = (kind: OverlayBox): void => {
    const page = newPage();
    page.state.isRefusing = true;
    globalThis.overlayPage = page;
    const held = ref(false);
    const open = computed({
        get: () => held.value,
        set: (isOpen) => {
            page.log.push(`told ${isOpen}`);
            held.value = isOpen || page.state.isRefusing;
        }
    });
    createApp(() => BOXES[kind](open, page.log)).mount(stage());
};

/**
 * Draws one of the pages.
 *
 * @param scene - which one
 */
export const showScene = (scene: OverlayScene): void => {
    const page = newPage();
    globalThis.overlayPage = page;
    createApp(() => (SCENES[scene] as (page: OverlayPage) => VNode[])(page)).mount(stage());
};
