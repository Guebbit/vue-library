/** Today, known only after mount. */
import { mount } from '@vue/test-utils';
import { createSSRApp, defineComponent, nextTick, reactive } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useToday } from '../../../src/composables/index';
import type { DateSettings } from '../../../src/internal/index';

/** Shows today; its settings can change. */
const settings = reactive<DateSettings>({});

/** What each render saw, first to last. */
const rendered: (string | undefined)[] = [];

const Today = defineComponent({
    name: 'UiToday',
    setup() {
        const today = useToday(() => settings);

        return () => {
            rendered.push(today.value?.day);
            return <p>{today.value?.month ?? 'unknown'}</p>;
        };
    }
});

describe('useToday', () => {
    beforeEach(() => {
        vi.useFakeTimers({ now: new Date('2026-12-25T23:30:00Z'), toFake: ['Date'] });
        Object.assign(settings, { locale: undefined, timeZone: undefined });
        rendered.length = 0;
        return () => {
            vi.useRealTimers();
        };
    });

    it('is unknown in the first render, then today', async () => {
        mount(Today);
        await nextTick();

        expect(rendered).toEqual([undefined, '25']);
    });

    it('is unknown on the server', async () => {
        expect(await renderToString(createSSRApp(Today))).toBe('<p>unknown</p>');
    });

    it('follows changed settings', async () => {
        const wrapper = mount(Today);
        Object.assign(settings, { timeZone: 'Asia/Tokyo', locale: 'it' });
        await nextTick();

        expect(rendered.at(-1)).toBe('26');
        expect(wrapper.text()).toBe('dicembre');
    });
});
