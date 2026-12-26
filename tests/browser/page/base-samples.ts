/**
 * @module
 * What `base` gives for a set of dates, and what it says about a colour without a value. The dates
 * are computed in Node and in each browser, and must be the same.
 */
import { createApp } from 'vue';
import {
    type DateInput,
    dateParts,
    type DateSettings,
    formatNumber,
    monthParts
} from '../../../src/internal/dates';
import { UiFixture } from '../../../src/internal/fixture/UiFixture';

/** A day, a clock time, an instant, and an instant near midnight. */
const DATES: DateInput[] = [
    '2026-12-25',
    '2026-03-29T02:30',
    '2026-12-25T20:05:00+01:00',
    1_767_225_599_000
];

/** Languages with other digits, orders and words, and zones on both sides of UTC. */
const SETTINGS: DateSettings[] = [
    {},
    { locale: 'en-US', timeZone: 'America/New_York' },
    { locale: 'it', timeZone: 'Europe/Rome' },
    { locale: 'de', timeZone: 'Asia/Kolkata' },
    { locale: 'fr', timeZone: 'Pacific/Auckland' },
    { locale: 'ja', timeZone: 'Asia/Tokyo' },
    { locale: 'pt-BR', timeZone: 'America/Sao_Paulo' }
];

/** Every date in every setting, by a name a reader understands. */
export const dateSamples = (): Record<string, unknown> =>
    Object.fromEntries(
        SETTINGS.flatMap((settings): [string, unknown][] => {
            const name = `${settings.locale ?? 'unset'} · ${settings.timeZone ?? 'unset'}`;
            return [
                ...DATES.map((date): [string, unknown] => [
                    `${name} · ${String(date)}`,
                    dateParts(date, settings, 'Samples')
                ]),
                [`${name} · month`, monthParts('2026-12', settings, 'Samples')],
                [
                    `${name} · number`,
                    formatNumber(12_345.678, { locale: settings.locale }, 'Samples')
                ]
            ];
        })
    );

/**
 * Mounts the fixture in a colour and takes it away again: what is wrong with it is on the console.
 *
 * @param color - a role, whether the theme has it or not
 */
export const showColor = (color: string): void => {
    const place = document.createElement('div');
    document.body.append(place);
    const app = createApp(UiFixture, { color });
    app.mount(place);
    app.unmount();
    place.remove();
};
