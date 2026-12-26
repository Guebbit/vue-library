/**
 * Dates and numbers. The same parts must come out whatever the machine's own zone is, so
 * this file is also run with another `TZ`; what the browsers write is compared in `tests/browser`.
 */
import { describe, expect, it } from 'vitest';
import {
    type DateInput,
    dateParts,
    type DateSettings,
    dateToMs,
    formatNumber,
    monthParts,
    numberParts,
    type NumberSettings
} from '../../../src/internal/index';
import { asStub } from '../../support/stub';
import { collectWarnings } from '../../support/unit/warnings';

/** The parts of a date under a component's name. */
const partsOf = (value: DateInput, settings: DateSettings = {}) =>
    dateParts(value, settings, 'UiCard');

/** Day and clock, short enough to compare in a row. */
const shown = (value: DateInput, timeZone?: string): string => {
    const parts = partsOf(value, { timeZone });
    return `${parts?.month} ${parts?.day} ${parts?.hour}:${parts?.minute}`;
};

describe('a calendar day', () => {
    it.each(['Pacific/Kiritimati', 'Asia/Tokyo', 'UTC', 'America/Los_Angeles'])(
        'is the same day in %s',
        (timeZone) => {
            expect(partsOf('2026-12-25', { timeZone })).toStrictEqual({
                datetime: '2026-12-25',
                full: 'Friday, December 25, 2026',
                day: '25',
                month: 'December',
                monthShort: 'Dec',
                year: '2026',
                weekday: 'Friday',
                weekdayShort: 'Fri',
                weekdayNumber: 5,
                hour: undefined,
                minute: undefined
            });
        }
    );

    it('has a Sunday that is 7, not 0', () => {
        expect(partsOf('2026-12-27')?.weekdayNumber).toBe(7);
    });

    it('may lie in the first century', () => {
        expect(partsOf('0050-03-01')).toMatchObject({ day: '1', month: 'March', year: '50' });
    });
});

describe('a clock time without an offset', () => {
    it('is the clock of `timeZone`, given back as it was written', () => {
        expect(partsOf('2026-12-25T20:05', { timeZone: 'Europe/Rome' })).toStrictEqual({
            datetime: '2026-12-25T20:05',
            full: 'Friday, December 25, 2026 at 8:05 PM',
            day: '25',
            month: 'December',
            monthShort: 'Dec',
            year: '2026',
            weekday: 'Friday',
            weekdayShort: 'Fri',
            weekdayNumber: 5,
            hour: '20',
            minute: '05'
        });
    });

    it('moves forward when the clock jumps over it, and keeps its text', () => {
        expect(shown('2026-03-29T02:30', 'Europe/Rome')).toBe('March 29 03:30');
        expect(partsOf('2026-03-29T02:30', { timeZone: 'Europe/Rome' })?.datetime).toBe(
            '2026-03-29T02:30'
        );
    });

    it('is the first one when the clock shows it twice', () => {
        const ms = dateToMs('2026-10-25T02:30', { timeZone: 'Europe/Rome' }, 'UiCard');

        expect(new Date(ms!).toISOString()).toBe('2026-10-25T00:30:00.000Z');
    });

    it('has the new offset on the day after a change', () => {
        expect(dateToMs('2026-03-29T12:00', { timeZone: 'Europe/Rome' }, 'UiCard')).toBe(
            Date.parse('2026-03-29T10:00Z')
        );
    });

    it('moves by a whole day where a zone skipped one', () => {
        expect(shown('2011-12-30T12:00', 'Pacific/Apia')).toBe('December 31 12:00');
    });
});

describe('an instant', () => {
    /** One moment, written in every way there is. */
    const MOMENT = 1_798_228_800_000;

    it.each<[string, DateInput]>([
        ['text with Z', '2026-12-25T20:00Z'],
        ['text with an offset', '2026-12-26T01:30:00+05:30'],
        ['text with an offset west', '2026-12-25T15:00:00.000-05:00'],
        ['a Date', new Date(MOMENT)],
        ['milliseconds', MOMENT]
    ])('as %s is shown in `timeZone`', (_, value) => {
        expect(partsOf(value, { timeZone: 'Asia/Tokyo' })).toStrictEqual({
            datetime: '2026-12-25T20:00:00.000Z',
            full: 'Saturday, December 26, 2026 at 5:00 AM',
            day: '26',
            month: 'December',
            monthShort: 'Dec',
            year: '2026',
            weekday: 'Saturday',
            weekdayShort: 'Sat',
            weekdayNumber: 6,
            hour: '05',
            minute: '00'
        });
    });

    it('is shown in UTC when no zone is given', () => {
        expect(shown(MOMENT)).toBe('December 25 20:00');
    });

    it('may be midnight UTC of a day, which is the evening before in America', () => {
        expect(shown(new Date('2026-12-25'), 'America/New_York')).toBe('December 24 19:00');
    });

    it('may be 0', () => {
        expect(partsOf(0)?.datetime).toBe('1970-01-01T00:00:00.000Z');
    });

    it('keeps milliseconds and leaves out what is finer', () => {
        expect(partsOf('2026-12-25T20:00:01.23456Z')?.datetime).toBe('2026-12-25T20:00:01.234Z');
    });
});

describe('a language', () => {
    it.each([
        ['it', 'venerdì 25 dicembre 2026', '25', 'dicembre', 'dic', 'venerdì'],
        ['de', 'Freitag, 25. Dezember 2026', '25', 'Dezember', 'Dez', 'Freitag'],
        ['fr', 'vendredi 25 décembre 2026', '25', 'décembre', 'déc.', 'vendredi'],
        ['ja', '2026年12月25日金曜日', '25', '12月', '12月', '金曜日'],
        ['cs', 'pátek 25. prosince 2026', '25', 'prosinec', 'pro', 'pátek']
    ])(
        '%s has its own words and plain numbers',
        (locale, full, day, month, monthShort, weekday) => {
            expect(partsOf('2026-12-25', { locale })).toMatchObject({
                full,
                day,
                month,
                monthShort,
                weekday,
                year: '2026'
            });
        }
    );

    it.each([
        'de',
        'en',
        'en-GB',
        'en-US',
        'es',
        'fr',
        'it',
        'ja',
        'ko',
        'nl',
        'pt-BR',
        'sv',
        'zh'
    ])('%s writes 5 without a zero, and hours and minutes with one', (locale) => {
        expect(partsOf('2026-02-05T08:05', { locale })).toMatchObject({
            day: '5',
            hour: '08',
            minute: '05'
        });
        expect(partsOf('2026-02-05T00:00', { locale })?.hour).toBe('00');
    });

    it('has no narrow no-break space, on which browsers differ', () => {
        expect(partsOf('2026-12-25T20:00')?.full).toMatch(/8:00 PM$/);
    });

    it('falls back to English for a name the machine does not know', () => {
        const warnings = collectWarnings();

        for (const locale of ['en_US', 'xx', ''])
            expect(partsOf('2026-12-25', { locale })?.month).toBe('December');

        expect(warnings).toHaveLength(3);
        expect(warnings[0]).toContain('UiCard: unknown locale "en_US"');
    });
});

describe('a zone the machine does not know', () => {
    it('becomes UTC, with a warning', () => {
        const warnings = collectWarnings();

        expect(shown('2026-12-25T20:00Z', 'Nope/Zone')).toBe('December 25 20:00');
        expect(warnings).toEqual([
            expect.stringContaining('UiCard: unknown time zone "Nope/Zone"')
        ]);
    });
});

describe('what is no date', () => {
    it.each<[unknown]>([
        ['2026-02-30'],
        ['2026-13-01'],
        ['2026-00-10'],
        ['2026-12-25T24:00'],
        ['2026-12-25T20:60'],
        ['2026-12-25T20:00:60'],
        ['2026-12-25T20:00+24:00'],
        ['2026-12-25T20:00+0100'],
        ['12/25/2026'],
        ['2026-12-25 20:00'],
        ['2026-12'],
        [' 2026-12-25'],
        [''],
        [NaN],
        [Infinity],
        [new Date('nope')]
    ])('%s warns and gives nothing', (value) => {
        const warnings = collectWarnings();
        const input = value as DateInput;

        expect(partsOf(input)).toBeUndefined();
        expect(dateToMs(input, {}, 'UiCountdown')).toBeUndefined();
        expect(warnings).toEqual([
            expect.stringContaining('UiCard: cannot read the date'),
            expect.stringContaining('UiCountdown: cannot read the date')
        ]);
    });
});

describe('data that is not there yet', () => {
    it.each([undefined, null])('%s is no date, and nothing is said', (value) => {
        const warnings = collectWarnings();

        expect(dateParts(value, {}, 'UiCard')).toBeUndefined();
        expect(dateToMs(value, {}, 'UiCountdown')).toBeUndefined();
        expect(warnings).toEqual([]);
    });

    it('`null` for language and zone is unset', () => {
        const warnings = collectWarnings();
        const settings = asStub<DateSettings>({ locale: null, timeZone: null });

        expect(dateParts('2026-12-25T20:00', settings, 'UiCard')).toStrictEqual(
            dateParts('2026-12-25T20:00', {}, 'UiCard')
        );
        expect(monthParts('2026-12', settings, 'UiCard')).toStrictEqual(
            monthParts('2026-12', {}, 'UiCard')
        );
        expect(formatNumber(1234.5, asStub<NumberSettings>({ locale: null }), 'UiThing')).toBe(
            '1,234.5'
        );
        expect(warnings).toEqual([]);
    });
});

describe('monthParts', () => {
    it.each(['Pacific/Kiritimati', 'America/Los_Angeles'])('is the same in %s', (timeZone) => {
        expect(monthParts('2026-12', { timeZone }, 'UiTimeline')).toStrictEqual({
            datetime: '2026-12',
            full: 'December 2026',
            month: 'December',
            monthShort: 'Dec',
            year: '2026'
        });
    });

    it('speaks the language of the app', () => {
        expect(monthParts('2026-12', { locale: 'it' }, 'UiTimeline')?.full).toBe('dicembre 2026');
    });

    it.each(['2026-13', '2026-00', '2026-12-25', '2026', ''])(
        '%s warns and gives nothing',
        (value) => {
            const warnings = collectWarnings();

            expect(monthParts(value, {}, 'UiTimeline')).toBeUndefined();
            expect(warnings).toEqual([
                expect.stringContaining('UiTimeline: cannot read the month')
            ]);
        }
    );
});

describe('dateToMs', () => {
    it.each([
        ['UTC', '2026-12-25T00:00:00.000Z'],
        ['Asia/Tokyo', '2026-12-24T15:00:00.000Z'],
        ['America/New_York', '2026-12-25T05:00:00.000Z']
    ])('takes a calendar day as its midnight in %s', (timeZone, instant) => {
        expect(dateToMs('2026-12-25', { timeZone }, 'UiCountdown')).toBe(Date.parse(instant));
    });

    it('leaves an instant where it is', () => {
        const settings = { timeZone: 'Asia/Tokyo' };

        expect(dateToMs(1234, settings, 'UiCountdown')).toBe(1234);
        expect(dateToMs('1970-01-01T00:00:01Z', settings, 'UiCountdown')).toBe(1000);
    });
});

describe('numbers', () => {
    it('are English unless the app says otherwise', () => {
        expect(formatNumber(1234.5, {}, 'UiThing')).toBe('1,234.5');
        expect(formatNumber(1234.5, { locale: 'it' }, 'UiThing')).toBe('1234,5');
        expect(formatNumber(12_345.5, { locale: 'de' }, 'UiThing')).toBe('12.345,5');
    });

    it("take `Intl`'s own settings", () => {
        expect(formatNumber(0.256, { style: 'percent' }, 'UiThing')).toBe('26%');
    });

    it('come in pieces, the currency on its own', () => {
        const parts = numberParts(
            19.9,
            { style: 'currency', currency: 'EUR', locale: 'en' },
            'UiThing'
        );

        expect(parts.map(({ type, value }) => [type, value])).toEqual([
            ['currency', '€'],
            ['integer', '19'],
            ['decimal', '.'],
            ['fraction', '90']
        ]);
    });

    it('are plain English where the settings are refused, with a warning', () => {
        const warnings = collectWarnings();

        expect(formatNumber(1234.5, { locale: 'de', style: 'currency' }, 'UiThing')).toBe(
            '1,234.5'
        );
        expect(numberParts(5, asStub({ style: 'nope' }), 'UiOther')).toEqual([
            { type: 'integer', value: '5' }
        ]);
        expect(warnings).toEqual([
            expect.stringContaining('UiThing: the number settings {"style":"currency"}'),
            expect.stringContaining('UiOther: the number settings {"style":"nope"}')
        ]);
    });

    it('fall back to English for an unknown language', () => {
        const warnings = collectWarnings();

        expect(formatNumber(1234.5, { locale: 'en_US' }, 'UiThing')).toBe('1,234.5');
        expect(warnings).toEqual([expect.stringContaining('UiThing: unknown locale "en_US"')]);
    });
});
