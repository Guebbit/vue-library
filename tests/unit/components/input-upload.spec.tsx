/**
 * The four file controls: what each writes with nothing set, the check of a chosen file, the order
 * of the events, the names, the rows of the list, and each warning. That the markup equals css-ui's
 * is `tests/contract/markup.spec.ts`. Whatever writes files into the native input is
 * `tests/browser/keyboard/input-upload.spec.ts`: jsdom has no `DataTransfer`.
 */
import { flushPromises, mount } from '@vue/test-utils';
import { type Component, createSSRApp, defineComponent, nextTick, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { UiField } from '@guebbit/vue-ui/field';
import * as uploads from '@guebbit/vue-ui/input-upload';
import type { RefusedFile, UploadItem } from '@guebbit/vue-ui/input-upload';
import { badgeOf, splitName } from '../../../src/components/input-upload/file-words';
import { hydrate } from '../../support/unit/hydrate';
import { collectWarnings } from '../../support/unit/warnings';

/** An app's page, compiled as a template, with its state as `s`. */
const page = (template: string, state: object = {}): Component =>
    defineComponent({
        components: { ...uploads, UiField },
        setup: () => ({ s: state }),
        template
    });

/** What is mounted now, taken away after each test: a control listens on the document. */
let mounted: { unmount: () => void }[] = [];

afterEach(() => {
    for (const wrapper of mounted) wrapper.unmount();
    mounted = [];
});

/** Mounts a page in the document: names, labels and focus work only there. */
const show = (template: string, state?: object) => {
    const wrapper = mount(page(template, state), { attachTo: document.body });
    mounted.push(wrapper);
    return wrapper;
};

type Wrapper = ReturnType<typeof show>;

const inputOf = (wrapper: Wrapper): HTMLInputElement =>
    wrapper.find<HTMLInputElement>('input').element;

/** A file of so many bytes. */
const fileOf = (name: string, type = '', bytes = 1): File =>
    new File(['x'.repeat(bytes)], name, { type });

/** Chooses files as the browser's own window does. */
const choose = async (wrapper: Wrapper, ...files: File[]): Promise<void> => {
    const input = inputOf(wrapper);
    Object.defineProperty(input, 'files', { value: files, configurable: true });
    input.dispatchEvent(new Event('change', { bubbles: true }));
    await flushPromises();
};

const namesOf = (files: File | readonly File[] | null): string[] =>
    [files].flat().map((file) => file?.name ?? 'null');

/** The text of each element that a selector finds. */
const textsOf = (wrapper: Wrapper, selector: string): string[] =>
    wrapper.findAll(selector).map((element) => element.text());

/** One control whose events are written down in the order they come. */
const listen = (attributes: string) => {
    const seen: [string, ...string[]][] = [];
    const wrapper = show(`<UiInputUpload label="x" ${attributes} v-on="s.on" />`, {
        on: {
            'update:modelValue': (files: File | File[] | null) => {
                seen.push(['update', ...namesOf(files)]);
            },
            refuse: (files: readonly RefusedFile[]) => {
                seen.push([
                    'refuse',
                    ...files.map(({ file, reason }) => `${file.name}: ${reason}`)
                ]);
            }
        }
    });
    return { wrapper, seen };
};

/** Counts the addresses that are alive. */
const countAddresses = (): Set<string> => {
    const alive = new Set<string>();
    let count = 0;
    vi.stubGlobal(
        'URL',
        Object.assign(class extends URL {}, {
            createObjectURL: (): string => {
                count += 1;
                alive.add(`blob:${count}`);
                return `blob:${count}`;
            },
            revokeObjectURL: (address: string): void => {
                alive.delete(address);
            }
        })
    );
    return alive;
};

/** One row, with both listeners. */
const row = (item: object, attributes = '') =>
    show(`<UiInputUploadList :items="[s]" ${attributes} @remove="() => {}" @retry="() => {}" />`, {
        id: 1,
        name: 'a.pdf',
        ...item
    });

/** What a row says, and what its buttons are called. */
const read = (wrapper: Wrapper) => ({
    meta: textsOf(wrapper, '.input-upload-meta'),
    percent: textsOf(wrapper, '.input-upload-percent'),
    bar: wrapper.findAll('progress').map((bar) => bar.attributes('value') ?? 'runs'),
    buttons: wrapper.findAll('button').map((button) => button.attributes('aria-label'))
});

describe('with nothing set', () => {
    it.each([
        ['UiInputUpload', '<label class="input-upload"><input type="file"></label>'],
        [
            'UiInputUploadZone',
            '<label class="input-upload input-upload-zone"><span class="input-upload-icon" aria-hidden="true"></span><span class="input-upload-text">Drop a file here, or <span class="input-upload-browse">browse</span></span><input type="file"></label>'
        ],
        [
            'UiInputUploadAvatar',
            '<label class="input-upload input-upload-avatar"><span class="input-upload-icon" aria-hidden="true"></span><input type="file" accept="image/*"><span class="input-upload-edit" aria-hidden="true"></span></label>'
        ],
        ['UiInputUploadList :items="[]"', '<ul class="input-upload-list" aria-label="Files"></ul>']
    ])('%s writes no empty attribute', async (tag, html) => {
        const sent = await renderToString(createSSRApp(page(`<${tag} />`)));

        expect(sent.replaceAll(/<!--.*?-->/g, '')).toBe(html);
    });
});

describe('attributes', () => {
    it.each(['UiInputUpload', 'UiInputUploadZone', 'UiInputUploadAvatar'])(
        '%s: class and style on the box, the rest on the input',
        (name) => {
            const wrapper = show(
                `<${name} label="x" class="mine" style="width: 9em" id="a" name="b" data-x="c" />`
            );
            const box = wrapper.find('label');
            const input = wrapper.find('input');

            expect(box.classes()).toContain('mine');
            expect(box.attributes('style')).toBe('width: 9em;');
            expect(box.attributes('id')).toBeUndefined();
            expect(input.attributes()).toMatchObject({ id: 'a', name: 'b', 'data-x': 'c' });
            expect(input.attributes('class')).toBeUndefined();
        }
    );

    it('all go on the list itself', () => {
        const wrapper = show(
            '<UiInputUploadList :items="[]" class="mine" id="a" aria-label="Papers" />'
        );

        expect(wrapper.find('ul').attributes()).toMatchObject({
            id: 'a',
            class: 'input-upload-list mine',
            'aria-label': 'Papers'
        });
    });

    it('an own `aria-label` wins over `label`', () => {
        const wrapper = show('<UiInputUpload label="ours" aria-label="own" />');

        expect(wrapper.find('input').attributes('aria-label')).toBe('own');
    });

    it('`status`, `loading` and `disabled` reach the element that says them', () => {
        const wrapper = show(`
            <UiInputUpload label="a" status="error" />
            <UiInputUpload label="b" loading over />
            <UiInputUpload label="c" disabled over />`);
        const [wrong, busy, off] = wrapper.findAll('label');

        expect(wrong.classes()).toContain('input-error');
        expect(wrong.find('input').attributes('aria-invalid')).toBe('true');
        expect(busy.attributes('aria-busy')).toBe('true');
        expect(busy.classes()).not.toContain('input-upload-over');
        expect(busy.find('input').attributes('aria-disabled')).toBe('true');
        expect(busy.find('input').attributes('disabled')).toBeUndefined();
        expect(off.classes()).not.toContain('input-upload-over');
        expect(off.find('input').attributes('disabled')).toBeDefined();
    });
});

describe('a chosen file', () => {
    it.each([
        ['.PDF, .docx', fileOf('a.pdf'), true],
        ['.pdf', fileOf('A.PDF'), true],
        ['.pdf', fileOf('a.pdf.exe'), false],
        ['image/*', fileOf('a', 'image/png'), true],
        ['image/*', fileOf('a.png'), false],
        ['image/*,.heic', fileOf('a.HEIC'), true],
        ['IMAGE/PNG', fileOf('a', 'image/png'), true],
        ['image/png', fileOf('a', 'image/png-x'), false],
        [' , ', fileOf('a'), true]
    ])('accept="%s" and %o: taken is %s', async (accept, file, isTaken) => {
        const { wrapper, seen } = listen(`accept="${accept}"`);
        await choose(wrapper, file);

        expect(seen).toEqual(
            isTaken ? [['update', file.name]] : [['refuse', `${file.name}: type`]]
        );
    });

    it('is refused over `maxSize`, and only empty ones pass with 0', async () => {
        const some = listen('multiple :max-size="3"');
        await choose(some.wrapper, fileOf('three', '', 3), fileOf('four', '', 4));

        expect(some.seen).toEqual([
            ['update', 'three'],
            ['refuse', 'four: size']
        ]);

        const none = listen('multiple :max-size="0"');
        await choose(none.wrapper, fileOf('one'), fileOf('empty', '', 0));

        expect(none.seen).toEqual([
            ['update', 'empty'],
            ['refuse', 'one: size']
        ]);
    });

    it('is refused with all others where one is held', async () => {
        const { wrapper, seen } = listen('accept=".pdf"');
        await choose(wrapper, fileOf('a.pdf'), fileOf('b.txt'));

        expect(seen).toEqual([['refuse', 'a.pdf: count', 'b.txt: count']]);
    });

    it('replaces the one before, and an empty choice empties', async () => {
        const { wrapper, seen } = listen('');
        await choose(wrapper, fileOf('a'));
        await choose(wrapper, fileOf('b'));
        await choose(wrapper);

        expect(seen).toEqual([
            ['update', 'a'],
            ['update', 'b'],
            ['update', 'null']
        ]);
    });

    it('is in the model before the own `@change` of the app runs', async () => {
        const state = reactive({ file: null as File | null, heard: '' });
        const wrapper = show(
            '<UiInputUpload label="x" v-model="s.file" @change="s.heard = s.file?.name" />',
            state
        );
        await choose(wrapper, fileOf('a'));

        expect(state.heard).toBe('a');
    });

    it('that nobody hears refused warns once', async () => {
        const warnings = collectWarnings();
        const wrapper = show('<UiInputUpload label="x" accept=".pdf" />');
        await choose(wrapper, fileOf('a.txt'));
        await choose(wrapper, fileOf('b.txt'));

        expect(warnings).toEqual([expect.stringContaining('Listen to `@refuse`')]);
    });

    it('needs neither `DataTransfer` nor `createObjectURL`, as in an app’s own tests', async () => {
        const picture = fileOf('a.png', 'image/png');
        const state = reactive<{ file: File | null }>({ file: picture });
        const wrapper = show(
            '<UiInputUploadAvatar label="x" v-model="s.file" initials="ID" />',
            state
        );
        await nextTick();

        expect(wrapper.find('.input-upload-text').text()).toBe('ID');

        state.file = null;
        await nextTick();

        expect(inputOf(wrapper).value).toBe('');
    });
});

describe('misuse', () => {
    it.each([
        ['UiInputUpload :model-value="s.list"', 1],
        ['UiInputUploadZone multiple :model-value="s.file"', 1],
        ['UiInputUploadZone multiple :model-value="s.list"', 0],
        ['UiInputUpload :model-value="s.file"', 0],
        ['UiInputUpload multiple :model-value="null"', 0]
    ])('<%s> and the shape of the value: %i warning', (tag, count) => {
        const warnings = collectWarnings();
        show(`<${tag} label="x" />`, { list: [fileOf('a')], file: fileOf('a') });

        expect(warnings.filter((text) => text.includes('holds a list'))).toHaveLength(count);
    });

    it.each([
        ['<UiInputUpload />', 1],
        ['<UiInputUploadAvatar initials="ID" />', 1],
        ['<UiInputUpload title="x" />', 0],
        ['<UiInputUpload label="x" />', 0],
        ['<UiInputUploadZone />', 0],
        ['<UiInputUploadZone text="" />', 1],
        ['<UiField label="x"><UiInputUpload /></UiField>', 0],
        ['<label for="a">x</label><UiInputUpload id="a" />', 0]
    ])('%s without a name: %i warning', (template, count) => {
        const warnings = collectWarnings();
        show(template);

        expect(warnings.filter((text) => text.includes('it has no name'))).toHaveLength(count);
    });

    it('a link in the text of a zone, or in its hint, warns', () => {
        const warnings = collectWarnings();
        show('<UiInputUploadZone><b>fine</b></UiInputUploadZone>');

        expect(warnings).toEqual([]);

        show(
            '<UiInputUploadZone><template #hint><a href="/x">rules</a></template></UiInputUploadZone>'
        );

        expect(warnings).toEqual([expect.stringContaining('lies under the input')]);
    });

    it('`value` is not written, and warns', () => {
        const warnings = collectWarnings();
        const wrapper = show('<UiInputUpload label="x" value="a.pdf" type="text" />');

        expect(wrapper.find('input').attributes()).toEqual({ type: 'file', 'aria-label': 'x' });
        expect(warnings).toEqual([expect.stringContaining('`value` is not written')]);
    });
});

describe('the text of a zone', () => {
    it.each([
        ['', 'Drop a file here, or browse'],
        ['multiple', 'Drop files here, or browse'],
        ['browse="choose"', 'Drop a file here, or choose'],
        ['text="Add photos"', 'Add photos'],
        ['text="Drop it, or" browse="look"', 'Drop it, or look']
    ])('<UiInputUploadZone %s> says "%s"', (attributes, words) => {
        const wrapper = show(`<UiInputUploadZone ${attributes} />`);

        expect(textsOf(wrapper, '.input-upload-text')).toEqual([words]);
    });

    it('is left out when it is empty, and so is an empty hint', () => {
        const wrapper = show('<UiInputUploadZone label="x" text="" hint="" />');

        expect(wrapper.findAll('span')).toHaveLength(1);
    });

    it('is the slot’s, which knows whether a file is held over it', () => {
        const wrapper = show(`
            <UiInputUploadZone over v-slot="{ over }">{{ over }}</UiInputUploadZone>
            <UiInputUploadZone over loading v-slot="{ over }">{{ over }}</UiInputUploadZone>`);

        expect(textsOf(wrapper, '.input-upload-text')).toEqual(['true', 'false']);
    });

    it('its hint is part of the name, or the description where something else names it', () => {
        const wrapper = show(`
            <UiInputUploadZone hint="h" />
            <UiInputUploadZone hint="h" label="x" />
            <UiInputUploadZone hint="h" aria-label="x" />`);
        const [plain, labelled, own] = wrapper.findAll('label');

        expect(plain.find('.input-upload-hint').attributes('id')).toBeUndefined();
        expect(plain.find('input').attributes('aria-describedby')).toBeUndefined();
        for (const box of [labelled, own]) {
            const id = box.find('.input-upload-hint').attributes('id');

            expect(id).toBeTruthy();
            expect(box.find('input').attributes('aria-describedby')).toBe(id);
        }
    });

    it('in a Field both hints are read, the zone’s first, and the box is no label', () => {
        const wrapper = show(
            '<UiField label="Scan" hint="outer" required><UiInputUploadZone hint="inner" /></UiField>'
        );
        const input = wrapper.find('input');
        const described = input.attributes('aria-describedby')?.split(' ') ?? [];

        expect(described.map((id) => document.querySelector(`[id="${id}"]`)?.textContent)).toEqual([
            'inner',
            'outer'
        ]);
        expect(new Set(described).size).toBe(2);
        expect(input.attributes('required')).toBeDefined();
        expect(wrapper.find('.input-upload').element.tagName).toBe('DIV');
        expect(input.element.labels?.[0].textContent).toBe('Scan');
    });
});

describe('previews', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('the avatar draws the file, else `src`, else the initials, else a person', async () => {
        const alive = countAddresses();
        const state = reactive({
            file: null as File | null,
            src: '/old.jpg',
            initials: 'ID'
        });
        state.file = fileOf('a.png', 'image/png');
        const wrapper = show(
            '<UiInputUploadAvatar label="x" v-model="s.file" :src="s.src" :initials="s.initials" />',
            state
        );
        await nextTick();

        expect(wrapper.find('img').attributes('src')).toBe('blob:1');

        await wrapper.find('img').trigger('error');

        expect(wrapper.find('img').attributes('src')).toBe('/old.jpg');

        await wrapper.find('img').trigger('error');

        expect(wrapper.find('.input-upload-text').text()).toBe('ID');

        state.initials = '';
        state.file = null;
        await nextTick();

        expect(wrapper.find('.input-upload-icon').exists()).toBe(true);
        expect([...alive]).toEqual([]);
    });

    it('a list makes one for each picture without a `preview`, and none is left', async () => {
        const alive = countAddresses();
        const photo = fileOf('a.png', 'image/png');
        const items = reactive<UploadItem[]>([
            { id: 1, file: photo, status: 'done' },
            { id: 2, file: fileOf('b.pdf', 'application/pdf'), status: 'done' },
            { id: 3, file: fileOf('c.png', 'image/png'), preview: '/c.jpg', status: 'done' },
            { id: 4, file: photo, status: 'done' }
        ]);
        const wrapper = show('<UiInputUploadList :items="s" />', items);
        await nextTick();

        expect(wrapper.findAll('img').map((image) => image.attributes('src'))).toEqual([
            'blob:1',
            '/c.jpg',
            'blob:1'
        ]);

        items.shift();
        await nextTick();

        expect([...alive]).toEqual(['blob:1']);

        wrapper.unmount();

        expect([...alive]).toEqual([]);
    });

    it('of what is no file are not drawn, and the list says so once', async () => {
        const warnings = collectWarnings();
        const wrapper = show('<UiInputUploadList :items="s" />', [
            { id: 1, name: 'a.png', file: { name: 'a.png', type: 'image/png' }, status: 'done' },
            { id: 2, name: 'b.png', file: { name: 'b.png', type: 'image/png' }, status: 'done' },
            { id: 3, name: 'c.png', file: {}, status: 'done' }
        ]);
        await nextTick();

        expect(wrapper.findAll('img')).toHaveLength(0);
        expect(warnings).toEqual([
            'UiInputUploadList: a `file` is not a `File` of the browser, so its picture is not drawn. For a picture that lies on a server give its address.'
        ]);
    });

    it('of a right file that the page cannot address are not drawn, in silence', async () => {
        const warnings = collectWarnings();
        // As in an app's own tests: jsdom has no such function, and Vitest's refuses jsdom's files.
        const refuse = vi.fn((): string => {
            throw new TypeError('not a Blob');
        });
        vi.stubGlobal('URL', Object.assign(class extends URL {}, { createObjectURL: refuse }));
        const wrapper = show('<UiInputUploadList :items="s" />', [
            { id: 1, name: 'a.png', file: fileOf('a.png', 'image/png'), status: 'done' }
        ]);
        await nextTick();

        expect(refuse).toHaveBeenCalledOnce();
        expect(wrapper.findAll('img')).toHaveLength(0);
        expect(warnings).toEqual([]);
    });

    it('under `KeepAlive` the hidden avatar still draws its file, and leaves no address', async () => {
        const alive = countAddresses();
        const state = reactive({
            file: fileOf('a.png', 'image/png'),
            isShown: true
        });
        const wrapper = show(
            '<KeepAlive><UiInputUploadAvatar v-if="s.isShown" label="x" v-model="s.file" /></KeepAlive>',
            state
        );
        await nextTick();
        state.isShown = false;
        await nextTick();

        expect(wrapper.find('img').exists()).toBe(false);

        state.isShown = true;
        await nextTick();

        expect(wrapper.find('img').attributes('src')).toBe('blob:1');
        expect([...alive]).toEqual(['blob:1']);

        state.isShown = false;
        await nextTick();
        wrapper.unmount();

        expect([...alive]).toEqual([]);
    });
});

describe('a row', () => {
    it.each([
        [{ status: 'waiting', progress: 5 }, [], ['Wait'], ['runs'], ['Stop a.pdf']],
        [{ status: 'uploading' }, [], [], ['runs'], ['Stop a.pdf']],
        [{ status: 'uploading', progress: 64 }, [], ['64%'], ['64'], ['Stop a.pdf']],
        [{ status: 'done', size: 840_000 }, ['840 kB · sent'], [], [], ['Remove a.pdf']],
        [{ status: 'done' }, ['sent'], [], [], ['Remove a.pdf']],
        [
            { status: 'error', message: 'Too big.' },
            ['Not sent: Too big.'],
            [],
            [],
            ['Retry a.pdf', 'Remove a.pdf']
        ],
        [{ status: 'error' }, ['Not sent'], [], [], ['Retry a.pdf', 'Remove a.pdf']]
    ])('%o', (item, meta, percent, bar, buttons) => {
        const wrapper = row(item);

        expect(read(wrapper)).toEqual({ meta, percent, bar, buttons });
        expect(wrapper.find('li').attributes('aria-busy')).toBe(
            bar.length > 0 ? 'true' : undefined
        );
    });

    it.each([
        [99.6, '99%', false],
        [28.999999, '29%', false],
        [100, '100%', false],
        [140, '100%', true],
        [-3, '0%', true],
        [NaN, undefined, true]
    ])('progress %d is written "%s", and warns: %s', (progress, words, isWarned) => {
        const warnings = collectWarnings();
        const { percent } = read(row({ status: 'uploading', progress }));

        expect(percent.at(0)).toBe(words);
        expect(warnings).toHaveLength(isWarned ? 1 : 0);
    });

    it.each([
        [0, '0 bytes'],
        [1, '1 byte'],
        [999, '999 bytes'],
        [1000, '1 kB'],
        [999_499, '999 kB'],
        [999_500, '1 MB'],
        [1_340_000, '1.3 MB'],
        [999_950_000, '1 GB']
    ])('%d bytes are "%s"', (size, words) => {
        expect(read(row({ status: 'done', size })).meta).toEqual([`${words} · sent`]);
    });

    it('speaks the app’s language', () => {
        const words =
            'locale="it" done-label="inviato" remove-label="Togli" label="Documenti" waiting-label="Attendi"';
        const wrapper = row({ status: 'done', size: 1_340_000 }, words);

        expect(read(wrapper)).toMatchObject({
            meta: ['1,3 MB · inviato'],
            buttons: ['Togli a.pdf']
        });
        expect(wrapper.find('ul').attributes('aria-label')).toBe('Documenti');
        expect(read(row({ status: 'waiting' }, words)).percent).toEqual(['Attendi']);
    });

    it('names itself when it does not know the language', () => {
        const warnings = collectWarnings();
        row({ status: 'done', size: 2000 }, 'locale="en_US"');
        row({ status: 'uploading', progress: 5 }, 'locale="en_US"');

        expect(warnings).toEqual([
            expect.stringContaining('UiInputUploadList: unknown locale "en_US"')
        ]);
    });

    it('takes name and size from its file, unless they are given', () => {
        const file = fileOf('photo.pdf', '', 12);

        expect(textsOf(row({ name: undefined, file, status: 'done' }), 'li > span')).toEqual([
            'PDF',
            'photo.pdf',
            '12 bytes · sent',
            ''
        ]);
        expect(
            textsOf(row({ name: 'own.txt', size: 2000, file, status: 'done' }), 'li > span')
        ).toEqual(['TXT', 'own.txt', '2 kB · sent', '']);
    });

    it('draws no button nobody hears', async () => {
        const wrapper = show('<UiInputUploadList :items="s" @retry="() => {}" />', [
            { id: 1, name: 'a', status: 'error' },
            { id: 2, name: 'b', status: 'done' }
        ]);
        await nextTick();

        expect(wrapper.findAll('button')).toHaveLength(1);
        expect(wrapper.findAll('.input-upload-actions')).toHaveLength(1);
    });

    it('gives the app its own object back, own fields included', async () => {
        const state = reactive({
            items: [{ id: 1, name: 'a', status: 'error', tries: 7 }],
            seen: [] as unknown[]
        });
        const wrapper = show(
            '<UiInputUploadList :items="s.items" @retry="s.seen.push($event)" @remove="s.seen.push($event)" />',
            state
        );
        for (const button of wrapper.findAll('button')) await button.trigger('click');

        expect(state.seen).toHaveLength(2);
        expect(state.seen.every((item) => item === state.items[0])).toBe(true);
    });

    it('that is disabled says so, keeps its button and sends nothing', () => {
        const onRemove = vi.fn();
        const wrapper = show('<UiInputUploadList :items="s.items" @remove="s.onRemove" />', {
            items: [{ id: 1, name: 'a', status: 'done', disabled: true }],
            onRemove
        });
        const button = wrapper.find('button');
        button.element.click();

        expect(onRemove).not.toHaveBeenCalled();
        expect(button.attributes()).toMatchObject({ 'aria-disabled': 'true' });
        expect(button.attributes('disabled')).toBeUndefined();
        expect(wrapper.find('li').classes()).toContain('disabled');
    });

    it('its slot replaces the small line, and draws one where there is none', () => {
        const wrapper = show(
            `<UiInputUploadList :items="s">
                <template #meta="{ item }"><b v-if="item.id < 3">{{ item.id }}</b></template>
            </UiInputUploadList>`,
            [
                { id: 1, name: 'a', status: 'done' },
                { id: 2, name: 'b', status: 'waiting' },
                { id: 3, name: 'c', status: 'done' }
            ]
        );

        expect(textsOf(wrapper, '.input-upload-meta')).toEqual(['1', '2', 'sent']);
    });

    it('two with one `id` warn, and one that is not there yet is left out', () => {
        const warnings = collectWarnings();
        const wrapper = show('<UiInputUploadList :items="s" />', [
            { id: 1, name: 'a', status: 'done' },
            null,
            { id: 1, name: 'b', status: 'done' }
        ]);

        expect(wrapper.findAll('li')).toHaveLength(2);
        expect(warnings).toEqual([expect.stringContaining('the same `id`')]);
    });
});

describe('the words of a file', () => {
    it.each([
        ['rental-contract.pdf', ['rental-contract.pdf']],
        ['harbour-at-dusk-long-exposure-03.jpg', ['harbour-at-dusk-long-exposure-', '03.jpg']],
        ['all-raw-photos-of-the-week.zip', ['all-raw-photos-of-the-', 'week.zip']],
        ['averylongnamewithoutanyplacetocut.jpeg', ['averylongnamewithoutanyplaceto', 'cut.jpeg']],
        // A mark at the very end is no place to cut at.
        ['averylongnamewithoutanyplacetocut-', ['averylongnamewithoutanypla', 'cetocut-']],
        // A family of three, joined, and an accent of its own: neither is torn apart.
        ['a'.repeat(20) + '👨‍👩‍👧.a.jpg', ['a'.repeat(20), '👨‍👩‍👧.a.jpg']],
        ['a'.repeat(20) + 'e\u0301abc.jpg', ['a'.repeat(20), 'e\u0301abc.jpg']]
    ])('%s is drawn as %o', (name, parts) => {
        expect(splitName(name)).toEqual(parts);
        expect(splitName(name).join('')).toBe(name);
    });

    it.each([
        ['a.pdf', 'PDF'],
        ['a.tar.gz', 'GZ'],
        ['x.torrent', undefined],
        ['LICENSE', undefined],
        ['v1. final', undefined]
    ])('the badge of %s is %s', (name, badge) => {
        expect(badgeOf(name)).toBe(badge);
    });
});

it('all four wake up without a mismatch', async () => {
    const { html, place, unmount } = await hydrate(
        page(
            `<UiInputUpload label="a" /><UiInputUploadZone hint="h" label="b" />
            <UiInputUploadAvatar label="c" src="/a.jpg" /><UiInputUploadList :items="s" />`,
            [{ id: 1, file: fileOf('a.png', 'image/png'), status: 'done' }]
        )
    );

    expect(html).not.toContain('blob:');
    expect(place.querySelectorAll('input')).toHaveLength(3);

    unmount();
});
