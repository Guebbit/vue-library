/**
 * @module
 * What a component may leave behind when it goes: listeners on the page, timers, and addresses of
 * files, each of which keeps a whole file in memory.
 */
import { vi } from 'vitest';

/** How a listener is told apart from another: the browser compares `capture` alone. */
const isCapture = (options: unknown): boolean =>
    typeof options === 'object' && options !== null
        ? (options as AddEventListenerOptions).capture === true
        : options === true;

/** One listener that is there now. */
interface Listener {
    target: string;
    type: string;
    listener: unknown;
    capture: boolean;
}

/** What `watchLeftovers` gives back. */
export interface Leftovers {
    /** All that is there now, in words: `document: paste`, `a timer`, `an address of a file`. */
    now: () => string[];
}

/**
 * Begins to watch, with the clock stopped. `setup.ts` and the config put the spies back after the
 * test; the spec puts the clock back.
 */
export const watchLeftovers = (): Leftovers => {
    vi.useFakeTimers();
    let listeners: Listener[] = [];
    let made = 0;
    const addresses = new Set<string>();

    for (const [name, target] of [
        ['document', document],
        ['window', globalThis]
    ] as const) {
        const add = target.addEventListener.bind(target);
        const remove = target.removeEventListener.bind(target);
        const isSame =
            (type: string, listener: unknown, options: unknown) =>
            (one: Listener): boolean =>
                one.target === name &&
                one.type === type &&
                one.listener === listener &&
                one.capture === isCapture(options);
        vi.spyOn(target, 'addEventListener').mockImplementation(
            (type: string, listener: EventListenerOrEventListenerObject, options?: unknown) => {
                add(type, listener, options as AddEventListenerOptions);
                if (listeners.some(isSame(type, listener, options))) return;
                listeners.push({ target: name, type, listener, capture: isCapture(options) });
            }
        );
        vi.spyOn(target, 'removeEventListener').mockImplementation(
            (type: string, listener: EventListenerOrEventListenerObject, options?: unknown) => {
                remove(type, listener, options as EventListenerOptions);
                const isGone = isSame(type, listener, options);
                listeners = listeners.filter((one) => !isGone(one));
            }
        );
    }

    vi.stubGlobal(
        'URL',
        class extends URL {
            static override createObjectURL = (): string => {
                made += 1;
                const address = `blob:${made}`;
                addresses.add(address);
                return address;
            };

            static override revokeObjectURL = (address: string): void => {
                addresses.delete(address);
            };
        }
    );

    return {
        now: () => [
            ...listeners.map(({ target, type }) => `${target}: ${type}`),
            ...Array.from({ length: vi.getTimerCount() }, () => 'a timer'),
            ...[...addresses].map(() => 'an address of a file')
        ]
    };
};
