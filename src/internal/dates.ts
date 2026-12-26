/**
 * @module
 * Dates and numbers: the only file that names `Intl`. Unset means `en` and `UTC`, never
 * the machine's own, so server and browser write the same text in every language both know.
 *
 * Chromium has no words for about 20 languages that Node and Firefox do have, such as `eu`, `ga`
 * and `az`. There a page from a server differs from what the browser writes, which is a hydration
 * mismatch, and nothing here can add the words.
 */
import { warn } from './warn';

/**
 * What every date prop takes. A number is milliseconds. A string is ISO:
 *
 * - `'2026-12-25'` is a calendar day: `timeZone` never moves it. Pass this text for a day, not
 *   `new Date('2026-12-25')`, which is midnight UTC and still the 24th in America;
 * - with an offset or `Z` it is an instant, shown in `timeZone`;
 * - with a time and no offset (`'2026-12-25T20:00'`) it is the clock time in `timeZone`.
 */
export type DateInput = Date | string | number;

/** How dates are shown. */
export interface DateSettings {
    /** Unset is `en`. */
    locale?: string;
    /** Unset is `UTC`. */
    timeZone?: string;
}

/** What date slots receive, as one object: `<template #date="{ day, month }">`. All texts are in `locale`. */
export interface DateParts {
    /** For `<time datetime>`: a day or a clock time as it was given, an instant as `toISOString()`. */
    datetime: string;
    /** The whole date in words, with the time if there is one: the accessible text. */
    full: string;
    /** `'25'`, without a leading zero. */
    day: string;
    month: string;
    monthShort: string;
    year: string;
    weekday: string;
    weekdayShort: string;
    /** Monday is 1. */
    weekdayNumber: 1 | 2 | 3 | 4 | 5 | 6 | 7;
    /** Two digits, 24 hours. `undefined` for a calendar day. */
    hour: string | undefined;
    /** Two digits. `undefined` for a calendar day. */
    minute: string | undefined;
}

/** A month alone, for the timeline's slots. */
export type MonthParts = Pick<DateParts, 'datetime' | 'full' | 'month' | 'monthShort' | 'year'>;

/** `Intl`'s own number settings, with the locale beside them. */
export type NumberSettings = Intl.NumberFormatOptions & { locale?: string };

/** A date as it was understood. */
interface ReadDate {
    /** `day`: a calendar day · `clock`: a clock time without offset · `instant`: a moment. */
    kind: 'day' | 'clock' | 'instant';
    /** A day or a clock time: its fields as if they were UTC. An instant: its milliseconds. */
    ms: number;
}

/** One day in milliseconds. */
const DAY_MS = 86_400_000;

/** The language when none is given, or an unknown one. */
const DEFAULT_LOCALE = 'en';

/** The time zone when none is given, or an unknown one. */
const DEFAULT_ZONE = 'UTC';

/** The day; then optionally `T` and `hh:mm`, the seconds, a fraction, and `Z` or an offset. */
const DATE_TEXT =
    /^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2})(?::(\d{2})(?:\.(\d+))?)?(Z|[+-]\d{2}:\d{2})?)?$/;

/** `YYYY-MM`. */
const MONTH_TEXT = /^\d{4}-\d{2}$/;

/**
 * Runs what `Intl` may refuse.
 *
 * @returns its result, or `undefined` where `Intl` throws
 */
const attempt = <TResult>(make: () => TResult): TResult | undefined => {
    // eslint-disable-next-line no-restricted-syntax -- `Intl` reports an unknown locale, zone or setting only by throwing, and there is no other way to ask; the caller falls back and warns.
    try {
        return make();
    } catch {
        return undefined;
    }
};

/** Makes a function remember its results: building a formatter is slow, and a page repeats a few. */
const remember = <TResult>(make: (...key: string[]) => TResult) => {
    const known = new Map<string, TResult>();
    return (...key: string[]): TResult => {
        const name = key.join('|');
        if (!known.has(name)) known.set(name, make(...key));
        return known.get(name) as TResult;
    };
};

/** Whether this machine has the language: for an unknown one `Intl` takes the machine's own. */
const hasLocale = remember((locale) =>
    Boolean(attempt(() => Intl.DateTimeFormat.supportedLocalesOf(locale).length > 0))
);

/** Reads the fields a clock on the wall shows in a zone; `undefined` for an unknown zone. */
const wallFormat = remember((timeZone) =>
    attempt(
        () =>
            new Intl.DateTimeFormat(DEFAULT_LOCALE, {
                timeZone,
                hourCycle: 'h23',
                year: 'numeric',
                month: 'numeric',
                day: 'numeric',
                hour: 'numeric',
                minute: 'numeric',
                second: 'numeric'
            })
    )
);

/** The formatter for a locale, a zone and settings, all known to be good. */
const dateFormat = remember(
    (locale, timeZone, options) =>
        new Intl.DateTimeFormat(locale, {
            timeZone,
            ...(JSON.parse(options) as Intl.DateTimeFormatOptions)
        })
);

/** The number formatter; `undefined` where `Intl` refuses the settings. */
const numberFormat = remember((locale, options) =>
    attempt(() => new Intl.NumberFormat(locale, JSON.parse(options) as Intl.NumberFormatOptions))
);

/**
 * A locale this machine knows: the given one, or `en` with a warning.
 *
 * @param locale - as the app gave it; without one it is `en`
 * @param component - who asks: the warning names it
 */
export const knownLocale = (locale: string | null | undefined, component: string): string => {
    // Data that is not there yet may give `null`.
    if (locale === undefined || locale === null) return DEFAULT_LOCALE;
    if (hasLocale(locale)) return locale;
    warn(component, `unknown locale "${locale}", so "en" is used. Write it like "it" or "pt-BR".`);
    return DEFAULT_LOCALE;
};

/** A time zone this machine knows: the given one, or `UTC` with a warning. */
const knownZone = (timeZone: string | null | undefined, component: string): string => {
    if (timeZone === undefined || timeZone === null) return DEFAULT_ZONE;
    if (wallFormat(timeZone)) return timeZone;
    warn(
        component,
        `unknown time zone "${timeZone}", so "UTC" is used. Write it like "Europe/Rome".`
    );
    return DEFAULT_ZONE;
};

/** What the wall clock of a zone shows at an instant, its fields as if they were UTC. */
const wallOf = (ms: number, timeZone: string): number => {
    const fields = Object.fromEntries(
        (wallFormat(timeZone)?.formatToParts(ms) ?? []).map(({ type, value }) => [
            type,
            Number(value)
        ])
    );
    // `Date.UTC` would read the year 50 as 1950.
    const wall = new Date(ms);
    wall.setUTCFullYear(fields.year, fields.month - 1, fields.day);
    return wall.setUTCHours(fields.hour, fields.minute, fields.second);
};

/**
 * The instant at which the wall clock of a zone shows `wall`. A time that exists twice is the first
 * one; a time the clock jumps over moves forward by the jump, so 02:30 becomes 03:30.
 */
const instantOf = (wall: number, timeZone: string): number => {
    // The offsets in force a day before and a day after: around a change they differ.
    const [before, after] = [wall - DAY_MS, wall + DAY_MS].map(
        (near) => wall - (wallOf(near, timeZone) - near)
    );
    return wallOf(before, timeZone) !== wall && wallOf(after, timeZone) === wall ? after : before;
};

/** `+01:30` in milliseconds; `undefined` past 23:59. */
const offsetMs = (offset: string): number | undefined => {
    const [hours, minutes] = offset.slice(1).split(':').map(Number);
    if (hours > 23 || minutes > 59) return undefined;
    return (offset.startsWith('-') ? -1 : 1) * (hours * 60 + minutes) * 60_000;
};

/** Reads a date's text; `undefined` when it is not one. */
const readText = (text: string): ReadDate | undefined => {
    const match = DATE_TEXT.exec(text) as (string | undefined)[] | null;
    if (!match) return undefined;
    const [, day = '', time, second = '00', fraction = '', offset] = match;
    const whole = `${day}T${time ?? '00:00'}:${second}.${fraction.slice(0, 3).padEnd(3, '0')}Z`;
    const ms = Date.parse(whole);
    // JavaScript reads 30 February as 2 March: a date that does not come back was no real one.
    if (Number.isNaN(ms) || new Date(ms).toISOString() !== whole) return undefined;
    if (time === undefined) return { kind: 'day', ms };
    if (offset === undefined) return { kind: 'clock', ms };
    const shift = offset === 'Z' ? 0 : offsetMs(offset);
    return shift === undefined ? undefined : { kind: 'instant', ms: ms - shift };
};

/**
 * Reads any date the types allow; `undefined`, with a warning, when it is not one. Data that is not
 * there yet is no date either, and nothing is said.
 */
const readDate = (value: DateInput | null | undefined, component: string): ReadDate | undefined => {
    if (value === undefined || value === null) return undefined;
    // `new Date(true)` would be 1970.
    const moment = typeof value === 'number' || value instanceof Date ? value : NaN;
    const read =
        typeof value === 'string'
            ? readText(value)
            : { kind: 'instant' as const, ms: new Date(moment).getTime() };
    if (read && !Number.isNaN(read.ms)) return read;
    warn(
        component,
        `cannot read the date "${String(value)}": give a Date, milliseconds, or text like "2026-12-25" or "2026-12-25T20:00".`
    );
    return undefined;
};

/** The text of one piece of a formatted date. */
const piece = (parts: Intl.DateTimeFormatPart[], type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((part) => part.type === type)?.value ?? '';

/** Browsers and Node differ on the narrow no-break space, so it becomes a plain one. */
const plainSpaces = (text: string): string => text.replaceAll('\u202F', ' ');

/** Writes one date in several ways, in one locale and zone. */
const writer = (ms: number, locale: string, timeZone: string) => {
    const format = (options: Intl.DateTimeFormatOptions) =>
        dateFormat(locale, timeZone, JSON.stringify(options));
    return {
        text: (options: Intl.DateTimeFormatOptions): string =>
            plainSpaces(format(options).format(ms)),
        parts: (options: Intl.DateTimeFormatOptions): Intl.DateTimeFormatPart[] =>
            format(options).formatToParts(ms)
    };
};

/**
 * The pieces of a date, in the app's language. A date that cannot be read warns under `component`
 * and gives `undefined`; the component then draws no date. `null` and `undefined`, a date that is still
 * loading, give the same without a warning.
 *
 * @example dateParts('2026-12-25', { locale: 'it' }, 'UiCardCalendar')?.month // 'dicembre'
 */
export const dateParts = (
    value: DateInput | null | undefined,
    settings: DateSettings,
    component: string
): DateParts | undefined => {
    const read = readDate(value, component);
    if (!read) return undefined;
    const locale = knownLocale(settings.locale, component);
    const zone = knownZone(settings.timeZone, component);
    const isDay = read.kind === 'day';
    // A calendar day is written in UTC, where it was read: no zone can move it.
    const timeZone = isDay ? DEFAULT_ZONE : zone;
    const ms = read.kind === 'clock' ? instantOf(read.ms, zone) : read.ms;
    const { text, parts } = writer(ms, locale, timeZone);
    // Day, year, hour and minute are taken out of a whole date: written alone, some languages add
    // a word to them (`25日`, `20 Uhr`). Month and weekday are written alone.
    const whole = parts({
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
    });
    return {
        datetime:
            typeof value === 'string' && read.kind !== 'instant'
                ? value
                : new Date(ms).toISOString(),
        full: text({ dateStyle: 'full', ...(!isDay && { timeStyle: 'short' }) }),
        day: piece(whole, 'day'),
        month: text({ month: 'long' }),
        monthShort: text({ month: 'short' }),
        year: piece(whole, 'year'),
        weekday: text({ weekday: 'long' }),
        weekdayShort: text({ weekday: 'short' }),
        weekdayNumber: (new Date(wallOf(ms, timeZone)).getUTCDay() ||
            7) as DateParts['weekdayNumber'],
        hour: isDay ? undefined : piece(whole, 'hour'),
        minute: isDay ? undefined : piece(whole, 'minute')
    };
};

/**
 * The pieces of a month alone. Bad input is treated as in {@link dateParts}, which does not take
 * this form.
 *
 * @example monthParts('2026-12', {}, 'UiPanelTimelineTree')?.full // 'December 2026'
 */
export const monthParts = (
    value: string,
    settings: DateSettings,
    component: string
): MonthParts | undefined => {
    const read = MONTH_TEXT.test(value) ? readText(`${value}-01`) : undefined;
    if (!read) {
        warn(component, `cannot read the month "${value}": give text like "2026-12".`);
        return undefined;
    }
    knownZone(settings.timeZone, component);
    const { text, parts } = writer(read.ms, knownLocale(settings.locale, component), DEFAULT_ZONE);
    const whole = { year: 'numeric', month: 'long' } as const;
    return {
        datetime: value,
        full: text(whole),
        month: text({ month: 'long' }),
        monthShort: text({ month: 'short' }),
        year: piece(parts(whole), 'year')
    };
};

/**
 * Milliseconds, for the countdown. A calendar day is its midnight in `timeZone`. Bad input is
 * treated as in {@link dateParts}.
 */
export const dateToMs = (
    value: DateInput | null | undefined,
    settings: Pick<DateSettings, 'timeZone'>,
    component: string
): number | undefined => {
    const read = readDate(value, component);
    if (!read) return undefined;
    const zone = knownZone(settings.timeZone, component);
    return read.kind === 'instant' ? read.ms : instantOf(read.ms, zone);
};

/** The formatter of a number: the asked one, or a plain one in `en` where `Intl` refuses it. */
const numberWriter = (settings: NumberSettings, component: string): Intl.NumberFormat => {
    const { locale, ...options } = settings;
    const asked = numberFormat(knownLocale(locale, component), JSON.stringify(options));
    if (asked) return asked;
    warn(
        component,
        `the number settings ${JSON.stringify(options)} are not valid, so none is used.`
    );
    return new Intl.NumberFormat(DEFAULT_LOCALE);
};

/**
 * A number in words of the app's language.
 *
 * @param value - as it is counted
 * @param settings - `Intl`'s own, and the language
 * @param component - who asks: a warning names it
 *
 * @example formatNumber(12345.5, { locale: 'it' }, 'UiInputUploadList') // '12.345,5'
 */
export const formatNumber = (value: number, settings: NumberSettings, component: string): string =>
    numberWriter(settings, component).format(value);

/**
 * The pieces of a formatted number, for a price whose currency is an element of its own. Its
 * parameters are those of {@link formatNumber}.
 */
export const numberParts = (
    value: number,
    settings: NumberSettings,
    component: string
): Intl.NumberFormatPart[] => numberWriter(settings, component).formatToParts(value);
