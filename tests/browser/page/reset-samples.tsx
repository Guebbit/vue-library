/**
 * @module
 * A form with every kind of value, for the reset rule in a real browser: our text controls, and
 * native radios and checkboxes that use the same rule. Drawn in the browser, or on a server first.
 */
import {
    createSSRApp,
    createApp,
    defineComponent,
    nextTick,
    type PropType,
    ref,
    useModel
} from 'vue';
import { UiField } from '../../../src/components/field/index';
import { UiInput, UiInputTextarea } from '../../../src/components/input/index';
import { useFormReset } from '../../../src/composables/index';

/** What a test may ask for. */
export interface ResetSettings {
    /**
     * The app's own `@reset`. `stop`: stops the event. `prevent`: sets values of its own.
     * `change`: only sets a value, which the rule overwrites.
     */
    listener?: 'stop' | 'prevent' | 'change';
    /** The app turns every reset of the name into this. */
    refusesReset?: string;
}

/** One of three, as a radio group will be: one held value, three native controls. */
const Radios = defineComponent({
    props: { modelValue: { type: String, default: undefined } },
    emits: { 'update:modelValue': (_value: string) => true },
    setup(props) {
        const model = useModel(props, 'modelValue');
        const root = ref<HTMLElement>();
        const inputs = () => [...(root.value?.querySelectorAll('input') ?? [])];
        useFormReset(
            () => inputs()[0],
            model,
            (value) => {
                for (const input of inputs()) {
                    input.defaultChecked = input.value === value;
                    input.checked = input.value === value;
                }
            }
        );
        return () => (
            <div ref={root}>
                {['window', 'aisle', 'none'].map((seat) => (
                    <input
                        type="radio"
                        name="seat"
                        aria-label={seat}
                        value={seat}
                        checked={model.value === seat}
                        onChange={() => {
                            model.value = seat;
                        }}
                    />
                ))}
            </div>
        );
    }
});

/** One box of a shared list, as a checkbox will be. */
const Box = defineComponent({
    props: {
        modelValue: { type: Array as PropType<string[]>, default: undefined },
        value: { type: String, required: true }
    },
    emits: { 'update:modelValue': (_value: string[]) => true },
    setup(props) {
        const model = useModel(props, 'modelValue');
        const box = ref<HTMLInputElement>();
        useFormReset(
            () => box.value,
            model,
            (list) => {
                if (!box.value) return;
                box.value.defaultChecked = list?.includes(props.value) ?? false;
                box.value.checked = box.value.defaultChecked;
            }
        );
        return () => (
            <input
                ref={box}
                type="checkbox"
                name="news"
                aria-label={props.value}
                value={props.value}
                checked={model.value?.includes(props.value)}
                onChange={() => {
                    const list = model.value ?? [];
                    model.value = list.includes(props.value)
                        ? list.filter((item) => item !== props.value)
                        : [...list, props.value];
                }}
            />
        );
    }
});

/** The page's app. */
const createSample = ({ listener, refusesReset }: ResetSettings) =>
    defineComponent({
        setup() {
            const name = ref('Ada');
            const guests = ref<number | null>(2);
            const note = ref('Late');
            const seat = ref('aisle');
            const news = ref(['offers']);
            const outside = ref('code');

            const onReset = (event: Event): void => {
                if (listener === 'stop') event.stopPropagation();
                if (listener === 'prevent') event.preventDefault();
                if (listener) name.value = 'by the app';
            };

            return () => (
                <div>
                    <form id="reset-form" onReset={onReset}>
                        <UiField label="Name">
                            <UiInput
                                name="name"
                                modelValue={name.value}
                                onUpdate:modelValue={(value) => {
                                    name.value =
                                        value === 'Ada' && refusesReset ? refusesReset : value;
                                }}
                            />
                        </UiField>
                        <UiField label="Guests">
                            <UiInput name="guests" type="number" v-model={guests.value} />
                        </UiField>
                        <UiField label="Note">
                            <UiInputTextarea name="note" v-model={note.value} />
                        </UiField>
                        <UiField label="Free">
                            <UiInput name="free" modelValue="kept by itself" />
                        </UiField>
                        <Radios v-model={seat.value} />
                        <Box value="offers" v-model={news.value} />
                        <Box value="tips" v-model={news.value} />
                        <button type="reset">Reset</button>
                    </form>
                    <UiInput
                        label="Outside"
                        name="outside"
                        form="reset-form"
                        v-model={outside.value}
                    />
                    <button
                        type="button"
                        onClick={() => {
                            name.value = 'by code';
                            guests.value = null;
                            news.value = ['tips'];
                        }}
                    >
                        Change
                    </button>
                    <output aria-label="Held">
                        {[
                            name.value,
                            guests.value ?? 'null',
                            note.value,
                            seat.value,
                            news.value.join('+'),
                            outside.value
                        ].join('|')}
                    </output>
                </div>
            );
        }
    });

/**
 * The form as a server sends it. Called in Node, never in the page.
 *
 * @param settings - which form
 */
export const resetFormHtml = async (settings: ResetSettings): Promise<string> => {
    const { renderToString } = await import('vue/server-renderer');
    return renderToString(createSSRApp(createSample(settings)));
};

/**
 * Draws the form on the stage.
 *
 * @param settings - which form
 * @param html - the same form from the server, which is then hydrated
 */
export const showResetForm = async (settings: ResetSettings, html?: string): Promise<void> => {
    const place = document.querySelector<HTMLElement>('[data-testid="fixture-root"]')!;
    const sample = createSample(settings);
    place.innerHTML = html ?? '';
    const app = html === undefined ? createApp(sample) : createSSRApp(sample);
    app.mount(place);
    await nextTick();
};

/** What the form would send now, without waiting for anything. */
const sentNow = (form: HTMLFormElement): string =>
    [...new FormData(form)].map(([key, value]) => `${key}=${value as string}`).join('|');

/** What the form would send. */
export const sentByForm = (): string =>
    sentNow(document.querySelector<HTMLFormElement>('#reset-form')!);

/** Resets by script, and answers what the form would send in the same moment. */
export const resetByScript = (): string => {
    const form = document.querySelector<HTMLFormElement>('#reset-form')!;
    form.reset();
    return sentNow(form);
};
