/**
 * @module
 * What the three file controls share: one box around one native `<input type="file">`, its value,
 * and every way a file comes in.
 *
 * Files written by script fire no event, and the browser checks neither `accept` nor the number of
 * dropped files. So a drop and a paste are put into the native input and told as its own `change`:
 * there is one way in, one check, and the app's `@change` hears them all. The native input and the
 * model hold the same files at all times.
 */
import {
    computed,
    type ComputedRef,
    getCurrentInstance,
    h,
    type InputHTMLAttributes,
    mergeProps,
    nextTick,
    onActivated,
    onBeforeUnmount,
    onDeactivated,
    onMounted,
    type Ref,
    type SetupContext,
    shallowRef,
    useModel,
    type VNode,
    type VNodeChild,
    watch
} from 'vue';
import {
    useColorCheck,
    useFieldContext,
    useFieldControl,
    useFormReset,
    useMisuseCheck
} from '../../composables/index';
import {
    NO_CONTROL_NAME,
    VALUE_NOT_WRITTEN,
    type Color,
    type FieldControlAttrs,
    type Held,
    type Listener,
    optionClasses,
    type OptionValues,
    roleClass,
    splitAttrs,
    uiClass,
    type Vars,
    varStyle,
    type VarTable,
    warn
} from '../../internal/index';
import type { controlOptions } from './UiInputUpload.options';

/** A file that was not taken, and why. */
export interface RefusedFile {
    file: File;
    /**
     * `count`: several files where one is held · `type`: not in `accept`, or a folder · `size`: over
     * `maxSize`.
     */
    reason: 'type' | 'size' | 'count';
}

/** What a control holds: one file, or a list with `multiple`. */
type HeldFiles = File | readonly File[] | null;

/** What is sent: a list of its own for each choice, so an app may keep and change it. */
export type SentFiles<TMultiple extends boolean | undefined> = TMultiple extends true
    ? File[]
    : File | null;

/** The native attributes that reach the input. */
export type UploadNative = Omit<
    InputHTMLAttributes,
    'type' | 'value' | 'checked' | 'size' | 'readonly'
> & {
    /** Takes a whole folder, where the browser can. Vue's own types do not know it. */
    webkitdirectory?: boolean;
};

/** Props of a control with `multiple`, which decides the type of the value. */
export type Chosen<TProps, TMultiple extends boolean | undefined> = Omit<
    TProps,
    'multiple' | 'modelValue' | 'onUpdate:modelValue'
> & {
    multiple?: TMultiple;
    modelValue?: Held<File, TMultiple>;
    'onUpdate:modelValue'?: Listener<SentFiles<TMultiple>, undefined, TMultiple>;
};

/** The events of a control with `multiple`. */
export interface FileEmit<TMultiple extends boolean | undefined> {
    (event: 'update:modelValue', value: SentFiles<TMultiple>): void;
    (event: 'refuse', files: readonly RefusedFile[]): void;
}

/** The props the three have. */
interface FileControlProps extends OptionValues<typeof controlOptions> {
    readonly modelValue?: HeldFiles;
    readonly multiple?: boolean;
    readonly accept?: string;
    readonly maxSize?: number;
    readonly label?: string;
    readonly over?: boolean;
    readonly color?: Color;
    readonly vars?: Vars<VarTable>;
}

/** What differs between them. */
interface FileControlSettings {
    /** The component's Vue name, for warnings. */
    name: string;
    /** The classes the box always has. */
    classes: readonly string[];
    /** Its table: the shared rows, and its own `shape`. */
    options: typeof controlOptions;
    /** The variables it offers. */
    vars: VarTable;
    /** What may be chosen when `accept` is unset. */
    accept?: string;
    /** Whether the box holds words that name the input. */
    isNamedByText?: boolean;
}

/** What a component draws with. */
interface FileControl {
    box: Readonly<Ref<HTMLElement | null>>;
    held: Readonly<Ref<HeldFiles>>;
    /** Whether the box looks as with a file held over it. */
    isOver: ComputedRef<boolean>;
    /** What the Field around it gives the input. */
    field: ComputedRef<FieldControlAttrs>;
    /** Whether a Field names the input. The box is then no `<label>`. */
    isInField: ComputedRef<boolean>;
    /**
     * The box, with what `content` puts around the ready input.
     *
     * @param content - draws the direct children; the input is one of them
     * @param extra - attributes for the input that win over the Field's, not over the app's
     */
    draw: (content: (input: VNode) => VNodeChild[], extra?: Record<string, unknown>) => VNode;
}

/**
 * How long the look of a held file outlives the last `dragover`. A living drag repeats that event
 * all the time, and a cancelled one may end without any event.
 */
const DRAG_SILENCE = 1000;

/** The attributes that can name the input without a `<label>`. */
const NAMING = ['aria-label', 'aria-labelledby', 'title'];

/** The held value as a new list; an entry that is not there yet is left out. */
export const filesOf = (value: HeldFiles | undefined): File[] =>
    [value].flat().filter((file): file is File => typeof file === 'object' && file !== null);

/** Whether two lists hold the same file objects in the same order. */
const isSame = (one: readonly File[], other: readonly File[]): boolean =>
    one.length === other.length && one.every((file, place) => file === other[place]);

/** Whether a file is one of those `accept` names, read as the browser reads the attribute. */
const isAccepted = (file: File, accept: string | undefined): boolean => {
    const wanted = (accept ?? '')
        .split(',')
        .map((word) => word.trim().toLowerCase())
        .filter(Boolean);
    const name = file.name.toLowerCase();
    const type = file.type.toLowerCase();
    return (
        wanted.length === 0 ||
        wanted.some((word) => {
            if (word.startsWith('.')) return name.endsWith(word);
            return word.endsWith('/*') ? type.startsWith(word.slice(0, -1)) : type === word;
        })
    );
};

/** Whether something is dragged that holds files: text and links are left to the browser. */
const holdsFiles = (event: DragEvent): boolean =>
    event.dataTransfer?.types.includes('Files') === true;

/**
 * The setup of a file control. `class` and `style` go on the box, every other attribute on the
 * input.
 *
 * @param props - the component's props
 * @param context - its attributes and its emit
 * @param settings - what is different between the three
 */
export const useFileControl = (
    props: FileControlProps,
    {
        attrs,
        emit
    }: {
        attrs: SetupContext['attrs'];
        emit: (event: 'refuse', files: readonly RefusedFile[]) => void;
    },
    settings: FileControlSettings
): FileControl => {
    const instance = getCurrentInstance();

    const box = shallowRef<HTMLElement | null>(null);

    const input = shallowRef<HTMLInputElement | null>(null);

    const model = useModel(props, 'modelValue');

    /** What the control holds, always in the shape `multiple` asks for. */
    const held = computed<HeldFiles>({
        get: () => {
            const files = filesOf(model.value);
            return props.multiple ? files : (files[0] ?? null);
        },
        set: (value) => {
            model.value = value;
        }
    });

    const context = useFieldContext();

    const isInField = computed(() => context?.controlId.value !== undefined);

    const field = useFieldControl('single', () => props.label);

    const accept = (): string | undefined => props.accept ?? settings.accept;

    /** Asked at each event: a `<fieldset>` may have disabled the input without telling Vue. */
    const isStopped = (): boolean =>
        props.disabled === true ||
        props.loading === true ||
        input.value?.matches(':disabled') === true;

    /** Dropped folders: the browser hands one over as if it were a small file. */
    const folders = new WeakSet<File>();

    /** Puts files into the native input. No event is fired. */
    const put = (files: readonly File[]): void => {
        const element = input.value;
        if (!element || isSame([...(element.files ?? [])], files)) return;
        if (files.length === 0) {
            element.value = '';
            return;
        }
        // jsdom, in an app's own tests, has none.
        if (typeof DataTransfer === 'undefined') return;
        const carrier = new DataTransfer();
        for (const file of files) carrier.items.add(file);
        element.files = carrier.files;
    };

    const putHeld = (): void => {
        put(filesOf(held.value));
    };

    useFormReset(
        () => input.value,
        held,
        (value) => {
            put(filesOf(value));
        }
    );

    /** The one check, for every way in. */
    const reasonAgainst = (file: File, count: number): RefusedFile['reason'] | undefined => {
        if (!props.multiple && count > 1) return 'count';
        if (folders.has(file) || !isAccepted(file, accept())) return 'type';
        const limit = props.maxSize as number | null | undefined;
        return typeof limit === 'number' && file.size > limit ? 'size' : undefined;
    };

    const refuse = (refused: readonly RefusedFile[]): void => {
        emit('refuse', refused);
        if (!instance?.vnode.props?.onRefuse)
            warn(
                settings.name,
                'a file was refused and nobody is told. Listen to `@refuse` and say why, in `error` of UiField for example.'
            );
    };

    const onChange = async (): Promise<void> => {
        const chosen = [...(input.value?.files ?? [])];
        const good: File[] = [];
        const refused: RefusedFile[] = [];
        for (const file of chosen) {
            const reason = reasonAgainst(file, chosen.length);
            if (reason) refused.push({ file, reason });
            else good.push(file);
        }
        if (good.length > 0 || refused.length === 0) {
            put(good);
            held.value = props.multiple ? good : (good[0] ?? null);
        } else putHeld();
        if (refused.length > 0) refuse(refused);
        // The app may hold another value than was sent: the input follows it.
        await nextTick();
        putHeld();
    };

    /** Files that did not come through the browser's own window. */
    const take = (files: readonly File[]): void => {
        if (files.length === 0) return;
        put(files);
        for (const type of ['input', 'change'])
            input.value?.dispatchEvent(new Event(type, { bubbles: true }));
    };

    const isDragged = shallowRef(false);

    let silence: ReturnType<typeof setTimeout> | undefined;

    const endDrag = (): void => {
        clearTimeout(silence);
        isDragged.value = false;
    };

    /** With `webkitdirectory` only the browser can read a folder, so the drop is its own. */
    const isLeftToBrowser = (): boolean => input.value?.webkitdirectory === true && !isStopped();

    const onDragover = (event: DragEvent): void => {
        if (!event.dataTransfer || !holdsFiles(event)) return;
        const isRefusing = isStopped();
        // On a stopped box too: without this a drop opens the file in the tab.
        if (!isLeftToBrowser()) {
            event.preventDefault();
            event.dataTransfer.dropEffect = isRefusing ? 'none' : 'copy';
        }
        if (isRefusing) return;
        clearTimeout(silence);
        silence = setTimeout(endDrag, DRAG_SILENCE);
        isDragged.value = true;
    };

    const onDragleave = (event: DragEvent): void => {
        if (!box.value?.contains(event.relatedTarget as Node | null)) endDrag();
    };

    const onDrop = (event: DragEvent): void => {
        endDrag();
        if (!event.dataTransfer || !holdsFiles(event) || isLeftToBrowser()) return;
        event.preventDefault();
        if (isStopped()) return;
        // Read at once: after the event the browser takes the list away.
        const files = [...event.dataTransfer.items].flatMap((item) => {
            const file = item.kind === 'file' ? item.getAsFile() : null;
            if (!file) return [];
            if (item.webkitGetAsEntry()?.isDirectory) folders.add(file);
            return [file];
        });
        take(files);
    };

    /** On `document`: Firefox sends a paste to the page, also while the input has the focus. */
    const onPaste = (event: ClipboardEvent): void => {
        const files = [...(event.clipboardData?.files ?? [])];
        if (files.length === 0 || !input.value?.matches(':focus') || isStopped()) return;
        event.preventDefault();
        take(files);
    };

    /** The click behind mouse, Space and Enter: it opens the browser's window. */
    const onClick = (event: MouseEvent): void => {
        if (props.loading) event.preventDefault();
    };

    const stopListening = (): void => {
        document.removeEventListener('paste', onPaste);
    };

    const listen = (): void => {
        document.addEventListener('paste', onPaste);
    };

    // In a KeepAlive the view may be away while the page is there.
    onActivated(listen);

    onDeactivated(stopListening);

    onMounted(async () => {
        listen();
        // Chosen before the script came.
        if (input.value?.files?.length) await onChange();
        else putHeld();
    });

    onBeforeUnmount(() => {
        stopListening();
        clearTimeout(silence);
    });

    watch(held, putHeld, { flush: 'post' });

    const isOver = computed(
        () =>
            !props.disabled &&
            !props.loading &&
            ((props.over as boolean | null | undefined) ?? isDragged.value)
    );

    useColorCheck(settings.name, box, () => props.color);

    useMisuseCheck(() => {
        const { value } = model;
        if (attrs.value !== undefined) warn(settings.name, VALUE_NOT_WRITTEN);
        if (value && Array.isArray(value) !== (props.multiple === true))
            warn(
                settings.name,
                '`v-model` holds a list with `multiple`, and one file or `null` without it.'
            );
        const element = input.value;
        if (!element || NAMING.some((name) => element.getAttribute(name)?.trim())) return;
        const isNamed = [...(element.labels ?? [])].some(
            (label) => (label !== box.value || settings.isNamedByText) && label.textContent.trim()
        );
        if (!isNamed && !isInField.value) warn(settings.name, NO_CONTROL_NAME);
    });

    const draw: FileControl['draw'] = (content, extra = {}) => {
        const { wrapper, control } = splitAttrs(attrs);
        const { type: _type, value: _value, ...own } = control;
        const wanted = accept();
        const native = h(
            'input',
            mergeProps(
                {
                    key: 'input',
                    ref: input,
                    type: 'file',
                    ...(wanted && { accept: wanted }),
                    ...(props.multiple && { multiple: true }),
                    ...(props.disabled && { disabled: true }),
                    ...(props.loading && { 'aria-disabled': 'true' }),
                    ...(props.label && { 'aria-label': props.label }),
                    ...(props.status === 'error' && { 'aria-invalid': 'true' }),
                    onChange,
                    onClick
                },
                { ...field.value },
                extra,
                own
            )
        );
        return h(
            isInField.value ? 'div' : 'label',
            mergeProps(
                {
                    ref: box,
                    class: uiClass(
                        settings.classes,
                        optionClasses(settings.options, { ...props, over: isOver.value }),
                        roleClass(props.color)
                    ),
                    ...(props.loading && { 'aria-busy': 'true' }),
                    onDragenter: onDragover,
                    onDragover,
                    onDragleave,
                    onDrop
                },
                varStyle(settings.vars, props.vars),
                wrapper
            ),
            content(native)
        );
    };

    return { box, held, isOver, field, isInField, draw };
};
