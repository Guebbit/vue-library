/**
 * The arithmetic of the countdown: how the time left is split into units, and when the next second
 * begins.
 */
import { describe, expect, it } from 'vitest';
import {
    type CountdownTime,
    type CountdownUnit,
    splitTime,
    toNextSecond
} from '../../../src/components/card-countdown/countdown-time';

const SECOND = 1000;

const HOUR = 3600 * SECOND;

const DAY = 24 * HOUR;

const ALL: CountdownUnit[] = ['days', 'hours', 'minutes', 'seconds'];

describe('splitTime', () => {
    it.each<[string, number, CountdownUnit[], CountdownTime]>([
        [
            'splits from large to small',
            2 * DAY + 10 * HOUR + 45 * 60 * SECOND + 7 * SECOND,
            ALL,
            { days: 2, hours: 10, minutes: 45, seconds: 7 }
        ],
        ['puts a left out unit in the next smaller one', 58 * HOUR, ['hours'], { hours: 58 }],
        ['rounds the smallest unit up', 61 * SECOND, ['days', 'minutes'], { days: 0, minutes: 2 }],
        [
            'carries what it rounds up',
            DAY - 999,
            ALL,
            { days: 1, hours: 0, minutes: 0, seconds: 0 }
        ],
        ['shows ten for ten seconds', 10 * SECOND, ['seconds'], { seconds: 10 }],
        ['keeps every digit of the days', 1000 * DAY, ['days', 'hours'], { days: 1000, hours: 0 }],
        ['is zero at the end', 0, ['hours', 'seconds'], { hours: 0, seconds: 0 }],
        ['is zero after the end', -5 * SECOND, ['seconds'], { seconds: 0 }],
        ['is empty without units', HOUR, [], {}]
    ])('%s', (_, left, units, time) => {
        expect(splitTime(left, units)).toEqual(time);
    });
});

describe('toNextSecond', () => {
    it.each([
        [10_000, 1000],
        [9999, 999],
        [9001, 1],
        [1, 1]
    ])('of %i ms is %i', (left, wait) => {
        expect(toNextSecond(left)).toBe(wait);
    });
});
