/**
 * @module
 * The four input selects for a real browser: drawn on a server first, so that a test can choose
 * before the page's script runs, with an app that refuses one value and changes a text.
 */
import { createSSRApp, defineComponent, nextTick, ref } from 'vue';
import {
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiInputSelectTags
} from '../../../src/components/input-select/index';

/** The page's app. It refuses `closed`. */
const Sample = defineComponent({
    setup() {
        const city = ref('lisbon');
        const word = ref('Bergen');
        const stops = ref<string[]>(['lisbon']);
        const seat = ref('window');
        const guests = ref<string[]>(['Nora']);
        const topics = ref<string[]>(['lisbon']);

        const options = () => [
            { value: 'lisbon', label: 'Lisbon', note: 'Tram 28' },
            { value: 'bergen', label: word.value, note: 'The fish market' },
            { value: 'closed', label: 'Porto', note: 'Refused by the app' }
        ];

        return () => (
            <div>
                <UiInputSelect
                    label="City"
                    options={options()}
                    modelValue={city.value}
                    onUpdate:modelValue={(value: string) => {
                        if (value !== 'closed') city.value = value;
                    }}
                />
                <UiInputSelectList
                    label="Stops"
                    multiple
                    options={options()}
                    v-model={stops.value}
                />
                <UiInputSelectList
                    label="Seat"
                    options={[
                        { value: 'window', label: 'Window' },
                        { value: 'aisle', label: 'Aisle' }
                    ]}
                    v-model={seat.value}
                />
                <UiInputSelectTags label="Add a guest" name="guest" v-model={guests.value} />
                <UiInputSelectChips label="Topics" options={options()} v-model={topics.value} />
                <button
                    type="button"
                    onClick={() => {
                        word.value = 'Bergen, changed';
                    }}
                >
                    Change the words
                </button>
                <button
                    type="button"
                    onClick={() => {
                        city.value = 'bergen';
                    }}
                >
                    Choose by code
                </button>
                <output aria-label="Held">
                    {[
                        city.value,
                        stops.value.join('+'),
                        seat.value,
                        guests.value.join('+'),
                        topics.value.join('+')
                    ].join('|')}
                </output>
            </div>
        );
    }
});

/** The page as a server sends it. Called in Node, never in the browser. */
export const selectsHtml = async (): Promise<string> => {
    const { renderToString } = await import('vue/server-renderer');
    return renderToString(createSSRApp(Sample));
};

/** The element the tests draw in. */
const stage = (): HTMLElement =>
    document.querySelector<HTMLElement>('[data-testid="fixture-root"]')!;

/**
 * Puts the server's page on the stage, without its script.
 *
 * @param html - what `selectsHtml` gave
 */
export const placeSelects = (html: string): void => {
    stage().innerHTML = html;
};

/** Runs the page's script. */
export const wakeSelects = async (): Promise<void> => {
    createSSRApp(Sample).mount(stage());
    await nextTick();
};
